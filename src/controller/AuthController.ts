import type { Request, Response } from 'express';
import { inject, injectable } from 'inversify';
import AuthService from '../services/AuthService';
import { asyncHandler } from '../middleware/AsyncHandler';
import { success, error } from '../middleware/ResponseHandler';
import type { UserCreationAttributes } from '../models/user/User';
import { loginSchema, registerSchema } from '../utils/validation/schema';

@injectable()
export class AuthController {
  constructor(@inject(AuthService) private authService: AuthService) {}

  public login = asyncHandler(async (req: Request, res: Response) => {
    console.log('🚨 BREAKPOINT SHOULD HIT HERE!');
    console.log('🔐 Login attempt:', { email: req.body.email, timestamp: new Date().toISOString() });
    
    const { error: validationError } = loginSchema.validate(req.body);
    if (validationError) {
      console.log('❌ Validation error:', validationError.message);
      return error(res, 400, 'VALIDATION_ERROR', validationError.message);
    }

    const { email, password } = req.body;
    console.log('✅ Validation passed, attempting login for:', email);

    try {
      const { token, user } = await this.authService.login(email, password);
      console.log('✅ Login successful for user:', user.id);
      return success(res, 200, { userId:user.id, token: token }, 'Login successful');
    } catch (err:any) {
      console.log('❌ Login failed:', err.message);
      return error(res, 401, 'INVALID_CREDENTIALS', err.message);
    }
  });

  public register = asyncHandler(async (req: Request, res: Response): Promise<Response> => {
    const { error: validationError } = registerSchema.validate(req.body);
    if (validationError) {
      return error(res, 400, 'VALIDATION_ERROR', validationError.message);
    }

    const data: UserCreationAttributes = req.body;
    const user = await this.authService.register(data);
    return success(res, 201, {email: user.email, username: user.username}, 'User created successfully');
  });
}
