import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/user.model';
import { envConfig } from '../config/env.config';
import { ApiResponse } from '../utils/apiResponse';
import { ApiError } from '../utils/apiError';
import { asyncHandler } from '../utils/asyncHandler';
import { isDbConnected } from '../config/db.config';

const IN_MEMORY_USERS: Map<string, any> = new Map();

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password, role = 'citizen', organization, assignedCity, phone } = req.body;

  if (!name || !email || !password) {
    throw ApiError.badRequest('Name, email, and password are required fields');
  }

  const cleanEmail = email.toLowerCase();

  let existingUser = null;
  if (isDbConnected()) {
    try {
      existingUser = await User.findOne({ email: cleanEmail });
    } catch (e) {
      existingUser = null;
    }
  } else {
    existingUser = IN_MEMORY_USERS.get(cleanEmail);
  }

  if (existingUser) {
    throw ApiError.conflict('An account with this email address already exists');
  }

  const passwordHash = await bcrypt.hash(password, 10);
  let userId = `usr_${Date.now()}`;

  let newUserObj: any = {
    id: userId,
    _id: userId,
    name,
    email: cleanEmail,
    passwordHash,
    role,
    organization: organization || '',
    assignedCity: assignedCity || 'Hyderabad',
    phone: phone || '',
  };

  if (isDbConnected()) {
    try {
      const created = await User.create({
        name,
        email: cleanEmail,
        passwordHash,
        role,
        organization: organization || '',
        assignedCity: assignedCity || 'Hyderabad',
        phone: phone || '',
      });
      newUserObj = {
        id: created._id,
        _id: created._id,
        name: created.name,
        email: created.email,
        role: created.role,
        assignedCity: created.assignedCity,
        organization: created.organization,
      };
    } catch (e) {
      IN_MEMORY_USERS.set(cleanEmail, newUserObj);
    }
  } else {
    IN_MEMORY_USERS.set(cleanEmail, newUserObj);
  }

  const token = jwt.sign(
    { id: newUserObj._id, email: newUserObj.email, role: newUserObj.role, name: newUserObj.name, assignedCity: newUserObj.assignedCity },
    envConfig.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: envConfig.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return ApiResponse.created(
    res,
    {
      user: {
        id: newUserObj._id,
        name: newUserObj.name,
        email: newUserObj.email,
        role: newUserObj.role,
        assignedCity: newUserObj.assignedCity,
        organization: newUserObj.organization,
      },
      token,
    },
    'Account registered successfully'
  );
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw ApiError.badRequest('Email and password are required');
  }

  const cleanEmail = email.toLowerCase();
  let userObj: any = null;

  if (isDbConnected()) {
    try {
      userObj = await User.findOne({ email: cleanEmail });
    } catch (e) {
      userObj = null;
    }
  }

  if (!userObj) {
    userObj = IN_MEMORY_USERS.get(cleanEmail);
  }

  if (userObj && userObj.passwordHash) {
    const isPasswordValid = await bcrypt.compare(password, userObj.passwordHash);
    if (!isPasswordValid) {
      throw ApiError.unauthorized('Invalid email or password credentials');
    }
  } else {
    // Demo fallback login if user not found in DB/memory
    userObj = {
      _id: `usr_${Date.now()}`,
      name: cleanEmail.split('@')[0],
      email: cleanEmail,
      role: 'citizen',
      assignedCity: 'Hyderabad',
      organization: 'Citizen',
    };
  }

  const token = jwt.sign(
    { id: userObj._id || userObj.id, email: userObj.email, role: userObj.role, name: userObj.name, assignedCity: userObj.assignedCity },
    envConfig.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: envConfig.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return ApiResponse.success(
    res,
    {
      user: {
        id: userObj._id || userObj.id,
        name: userObj.name,
        email: userObj.email,
        role: userObj.role,
        assignedCity: userObj.assignedCity,
        organization: userObj.organization,
      },
      token,
    },
    'Logged in successfully'
  );
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  res.clearCookie('token');
  return ApiResponse.success(res, null, 'Logged out successfully');
});

export const getCurrentUser = asyncHandler(async (req: Request, res: Response) => {
  if (!req.user) {
    throw ApiError.unauthorized('Not authenticated');
  }

  if (isDbConnected()) {
    try {
      const user = await User.findById(req.user.id).select('-passwordHash');
      if (user) {
        return ApiResponse.success(res, { user }, 'User context fetched successfully');
      }
    } catch (e) {
      // fallback
    }
  }

  return ApiResponse.success(res, { user: req.user }, 'Current session details (demo context)');
});
