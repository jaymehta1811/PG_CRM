import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { loginApi } from '@/api/auth.api'
import { ROUTES } from '@/constants/routes'
import { useAuthStore } from '@/store/authStore'
import { setToken } from '@/utils/storage'
import type { LoginFormValues } from '@/schemas/auth.schema'

export function useLogin() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((s) => s.setAuth)

  return useMutation({
    mutationFn: (values: LoginFormValues) =>
      loginApi({
        identifier: values.identifier,
        password: values.password,
        remember: values.remember,
      }),
    onSuccess: (data, variables) => {
      setToken(data.token, variables.remember)
      setAuth(data.user)
      toast.success('Welcome back!')
      navigate(ROUTES.HOME, { replace: true })
    },
    onError: (err: Error) => {
      toast.error(err.message || 'Login failed')
    },
  })
}
