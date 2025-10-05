import React from 'react'
import { useParams } from '@tanstack/react-router'
import { EmployeeForm as EmployeeFormComponent } from '../../components/forms/EmployeeForm'

export const EmployeeForm: React.FC = () => {
  const { id } = useParams({ from: '/employees/$id/edit' })

  return <EmployeeFormComponent id={id} />
}
