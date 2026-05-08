'use client'
import { GetAllMembers } from '@/action/member.action'
import { DeleteServiceById, GetAllServices, ServiceResponse } from '@/action/service.action'
import { DataTable } from '@/components/custom/data-table'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useLoading } from '@/hooks/use-loading'
import { IconTrash } from '@tabler/icons-react'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { toast } from 'sonner'
import { PageContainer } from "@/components/layout/page-container"
import { PageHeader } from "@/components/layout/page-header"

type Props = {}
const columns = [
  {
    accessorKey: 'name',
    header: 'Name',
  },
  {
    accessorKey: 'description',
    header: 'Description',
  },
  {
    accessorKey: 'price',
    header: 'Price',
  },
  {
    accessorKey: 'duration',
    header: 'Duration',
  }
]

const DeleteColumn = [{
  accessorKey: 'id',
  header: 'Action',
  cellContent: <Button variant="destructive" size={"icon"} className='cursor-pointer'><IconTrash size={16} /></Button>,
  onClick: async (rowId: any) => {
    const result = await DeleteServiceById(rowId)
    toast.success("Service deleted successfully")
  }
}]

const MemberPage = (props: Props) => {
  const [serviceList, setServiceList] = React.useState<ServiceResponse[]>([])
  const { showLoading, hideLoading, isLoading } = useLoading()
  useEffect(() => {
    async function fetchData() {
      const data = await GetAllServices()
      setServiceList(data)
      hideLoading()
    }
    showLoading()
    fetchData()

  }, [])

  return (
    <PageContainer>
      <PageHeader 
        title="Services" 
        actions={
          <Link href={'/services/new'}>
            <Button>Create Service</Button>
          </Link>
        }
      />
      <DataTable dataRows={serviceList} columns={columns}
        // actionColumns={DeleteColumn}
        isLoading={isLoading} />
    </PageContainer>
  )
}

export default MemberPage