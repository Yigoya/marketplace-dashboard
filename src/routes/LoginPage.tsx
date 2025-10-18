import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { login } from '../services/auth'
import { useAuth } from '../store/auth'
import { Link, useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import { toastError } from '../store/toast'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

type FormValues = z.infer<typeof schema>

export default function LoginPage() {
  const { register: reg, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: 'yigoya03@gmail.com', password: '12345678' } })
  const { setAuth } = useAuth()
  const navigate = useNavigate()

  async function onSubmit(values: FormValues) {
    try {
      const res = await login({
        email: values.email,
        password: values.password,
        FCMToken: 'demo-token',
        deviceType: 'Web',
        deviceModel: 'Browser',
        operatingSystem: 'WEB',
      })
      setAuth(res.token, res.user)
      navigate('/businesses')
    } catch (e: any) {
      toastError(e?.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <Card className="w-full max-w-md p-6">
        <PageHeader title="Welcome back" />
        <p className="mt-1 text-sm text-gray-600">Sign in to manage your marketplace business.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3">
          <div>
            <label className="label">Email</label>
            <Input type="email" {...reg('email')} />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Password</label>
            <Input type="password" {...reg('password')} />
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
          </div>
          <Button disabled={isSubmitting} className="w-full">{isSubmitting ? 'Signing in…' : 'Sign in'}</Button>
        </form>
        <div className="mt-4 text-sm">No account? <Link to="/register" className="underline">Create one</Link></div>
      </Card>
    </div>
  )
}
