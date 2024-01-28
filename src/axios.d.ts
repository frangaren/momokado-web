import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import 'axios';

declare module 'axios' {
    export interface AxiosRequestConfig {
        [RETRY_UNAUTHORIZED]: boolean;
    }
}
