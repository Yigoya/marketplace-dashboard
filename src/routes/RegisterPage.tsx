import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { register as registerUser } from '../services/auth'
import { Link, useNavigate } from 'react-router-dom'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import PageHeader from '../components/ui/PageHeader'
import { toastError } from '../store/toast'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phoneNumber: z.string().min(7),
  password: z.string().min(6),
})

type FormValues = z.infer<typeof schema>

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({ resolver: zodResolver(schema) })
  const navigate = useNavigate()

  async function onSubmit(values: FormValues) {
    try {
      await registerUser(values)
      navigate('/login')
    } catch (e: any) {
      toastError(e?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <Card className="w-full max-w-md p-6">
        <PageHeader title="Create your account" />
        <p className="mt-1 text-sm text-gray-600">Manage your products, orders and more.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3">
          <div>
            <label className="label">Name</label>
            <Input {...register('name')} />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>
          <div>
            <label className="label">Email</label>
            <Input type="email" {...register('email')} />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <div>
            <label className="label">Phone</label>
            <Input {...register('phoneNumber')} />
            {errors.phoneNumber && <p className="mt-1 text-sm text-red-600">{errors.phoneNumber.message}</p>}
          </div>
          <div>
            <label className="label">Password</label>
            <Input type="password" {...register('password')} />
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
          </div>
          <Button disabled={isSubmitting} className="w-full">{isSubmitting ? 'Creating…' : 'Create account'}</Button>
        </form>
        <div className="mt-4 text-sm">Have an account? <Link to="/login" className="underline">Sign in</Link></div>
      </Card>
    </div>
  )
}
