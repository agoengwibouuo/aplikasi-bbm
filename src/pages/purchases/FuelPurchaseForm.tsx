import React from 'react'
import { useParams } from '@tanstack/react-router'
import { FuelPurchaseForm as FuelPurchaseFormComponent } from '../../components/forms/FuelPurchaseForm'

export const FuelPurchaseForm: React.FC = () => {
  const { id } = useParams({ from: '/purchases/$id/edit' })

  return <FuelPurchaseFormComponent id={id} />
}
