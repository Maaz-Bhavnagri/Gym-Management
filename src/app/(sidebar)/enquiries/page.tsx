'use client'
import { EnquiryResponse, GetAllEnquiry } from '@/action/enquiries.action'
import { GetAllMembers } from '@/action/member.action'
import { DataTable } from '@/components/custom/data-table'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useLoading } from '@/hooks/use-loading'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { PageContainer } from "@/components/layout/page-container"
import { PageHeader } from "@/components/layout/page-header"

type Props = {}
const columns = [
    {
        accessorKey: 'name',
        header: 'Name',
    },
    {
        accessorKey: 'phone',
        header: 'Phone',
    },
    {
        accessorKey: 'followupDate',
        header: 'Follow Up',
        cellClassName: 'capitalize',
    },
    {
        accessorKey: 'type',
        header: 'Type',
        cellClassName: 'capitalize',
    },
    {
        accessorKey: 'message',
        header: 'Message',
    }
]

const EnquiryPage =  (props: Props) => {
    const [enquiries, setEnquiries] = React.useState<EnquiryResponse[]>([])
    const {isLoading} = useLoading()
    useEffect(() => {
        const fetchData = async () => {
            const data = await GetAllEnquiry()
            setEnquiries(data)
        }
        fetchData()
    }, [])
  return (
        <PageContainer>
            <PageHeader 
                title="Enquiries" 
                actions={
                    <Link href={'/enquiries/new'}>
                        <Button>Create Enquiry</Button>
                    </Link>
                }
            />
            <DataTable dataRows={enquiries} columns={columns} isLoading={isLoading} />
        </PageContainer>
    )
}

export default EnquiryPage