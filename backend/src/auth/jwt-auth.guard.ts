import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

//this guard is a class that decides whether a request can proceed to the route handler (controller).
//Runs before the controller logic.
//Often used for authentication (checking tokens) or authorization (checking roles).

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
