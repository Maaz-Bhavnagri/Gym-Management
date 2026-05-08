'use client'
import { GetAllMembers, MemberResponse } from '@/action/member.action'
import { AddSales, SalesInput } from '@/action/sales.action'
import { GetAllServices, ServiceResponse } from '@/action/service.action'
import { DatePickerDemo } from '@/components/custom/date-picker'
import ItemSelector from '@/components/custom/item-selector'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useLoading } from '@/hooks/use-loading'
import React, { useEffect } from 'react'
import { toast } from 'sonner'
import { PageContainer } from "@/components/layout/page-container"
import { PageHeader } from "@/components/layout/page-header"
import { CardHeader, CardTitle } from '@/components/ui/card'

type Props = {}

const page = (props: Props) => {
    const [members, setMembers] = React.useState<MemberResponse[]>([])
    const [services, setServices] = React.useState<ServiceResponse[]>([])
    const [selected, setSelected] = React.useState({
        member: {},
        service: {}
    })
    const {showLoading, hideLoading} = useLoading()
    const [formState, setFormState] = React.useState<SalesInput>({
        member_id: '',
        service_id: '',
        description: '',
        discount: 0,
        amount: 0,
        paid: 0,
        startDate: ''
    })
    useEffect(() => {
        async function fetchData() {
            setMembers(await GetAllMembers())
            setServices(await GetAllServices())
        }
        fetchData()
    }, [])
    const handleInputChange = (
        e: any,
        field: keyof SalesInput
    ) => {
        setFormState((prev) => ({ ...prev, [field]: e }))
    }

    const handleOnSubmit = async () => {
        showLoading()
        if (formState.member_id === '' || formState.service_id === '' || formState.amount === 0 || formState.startDate === '' || formState.paid === null || formState.paid <= 0) {
            toast.error('Please fill all the required fields')
            hideLoading()
            return
        }
        if (formState.amount <= 0) {
            toast.error('Amount must be greater than zero')
            hideLoading()
            return
        }
        const response = await AddSales(formState)
        if (response.id) {
            toast.success('Sale added successfully')
            setFormState({
                member_id: '',
                service_id: '',
                description: '',
                discount: 0,
                amount: 0,
                paid: 0,
                startDate: ''
            })
            hideLoading()
            return
        }
        hideLoading()
        toast.error('Failed to add sale')
        
    }
    return (
        <PageContainer>
            <PageHeader 
                title="Create a new sale" 
                description="Fields marked with * are required" 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <Card>
                    <CardHeader>
                        <CardTitle>Sale Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label>
                                Member <span className="text-destructive">*</span>
                            </Label>
                            <ItemSelector data={members} valueKey="id" labelKey="name" onSelect={(value) => handleInputChange(value, "member_id")} placeholder="Select a member" searchPlaceholder="Search members..." onSelectGetRow={(row) => setSelected((prev) => ({ ...prev, member: row }))} />
                        </div>
                        <div className="space-y-2">
                            <Label>
                                Service <span className="text-destructive">*</span>
                            </Label>
                            <ItemSelector data={services} valueKey="id" labelKey="name" onSelect={(value) => handleInputChange(value, "service_id")} placeholder="Select a service" searchPlaceholder="Search services..."
                                onSelectGetRow={(row) => {
                                    setSelected((prev) => ({ ...prev, service: row }))
                                    setFormState((prev) => ({ ...prev, amount: row.price }))
                                }}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>
                                Start Date <span className="text-destructive">*</span>
                            </Label>
                            <div className="block">
                                <DatePickerDemo
                                    onDateChange={(e) => handleInputChange(e, "startDate")}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Input
                                placeholder="Description"
                                type="text"
                                onChange={(e) => handleInputChange(e.target.value, "description")}
                            />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Payment Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label>Amount Charged</Label>
                            <div className="p-3 bg-muted rounded-md font-medium">
                                ₹{formState.amount}
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Discount</Label>
                                <Input
                                    placeholder="Discount"
                                    type="number"
                                    defaultValue={0}
                                    onChange={(e) => handleInputChange(Number(e.target.value), "discount")}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Amount Paid <span className="text-destructive">*</span></Label>
                                <Input
                                    placeholder="Amount Paid"
                                    type="number"
                                    onChange={(e) => handleInputChange(Number(e.target.value), "paid")}
                                />
                            </div>
                        </div>

                        <Card className="bg-primary/5 border-primary/20">
                            <CardContent className="p-4 flex items-center justify-between font-semibold">
                                <span>Due Amount:</span>
                                <span className={formState.amount - formState.paid - formState.discount > 0 ? "text-destructive" : "text-green-600"}>
                                    ₹{formState.amount - formState.paid - formState.discount}
                                </span>
                            </CardContent>
                        </Card>

                        <div className="pt-4">
                            <Button className="w-full" onClick={handleOnSubmit}>
                                Create Sale
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </PageContainer>
    )
}

export default page