import React from 'react'
import { useParams } from '@tanstack/react-router'
import { VehicleForm as VehicleFormComponent } from '../../components/forms/VehicleForm'

export const VehicleForm: React.FC = () => {
  const { id } = useParams({ from: '/vehicles/$id/edit' })

  return <VehicleFormComponent id={id} />
}
