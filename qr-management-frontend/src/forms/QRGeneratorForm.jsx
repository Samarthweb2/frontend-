import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Button from '../components/Button'
import Input from '../components/Input'

export default function QRGeneratorForm({ onSubmit }) {
  const { handleSubmit, watch, register, formState: { errors } } = useForm({
    defaultValues: {
      text: 'https://example.com',
      size: 256,
      errorLevel: 'H',
    },
  })

  const onFormSubmit = (data) => {
    onSubmit && onSubmit(data)
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <Input
        label="QR Code Data"
        type="text"
        placeholder="Enter URL or text"
        {...register('text', { required: 'Data is required' })}
      />

      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Size
        </label>
        <input
          type="range"
          min="128"
          max="512"
          {...register('size')}
          className="w-full"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
          Error Level
        </label>
        <select
          {...register('errorLevel')}
          className="w-full px-3 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-700 dark:text-white"
        >
          <option value="L">Low (7%)</option>
          <option value="M">Medium (15%)</option>
          <option value="Q">Quartile (25%)</option>
          <option value="H">High (30%)</option>
        </select>
      </div>

      <Button type="submit" variant="primary" className="w-full">
        Generate QR Code
      </Button>
    </form>
  )
}
