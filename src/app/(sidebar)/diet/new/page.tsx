'use client'
import { GetAllMembers, MemberResponse } from '@/action/member.action'
import { AddSales, SalesInput } from '@/action/sales.action'
import { GetAllServices, ServiceResponse } from '@/action/service.action'
import { DatePickerDemo } from '@/components/custom/date-picker'
import ItemSelector from '@/components/custom/item-selector'
import { RadioSelect } from '@/components/custom/radio-select'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { format } from 'date-fns'
import React, { useEffect } from 'react'
import { toast } from 'sonner'
import { PageContainer } from "@/components/layout/page-container"
import { PageHeader } from "@/components/layout/page-header"
import { CardHeader, CardTitle } from '@/components/ui/card'

type Props = {}

const page = (props: Props) => {
    const [members, setMembers] = React.useState<MemberResponse[]>([])
    const [services, setServices] = React.useState<ServiceResponse[]>([])
    const [selected, setSelected] = React.useState<any>({
        member: {},
        service: {}
    })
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
        if (formState.member_id === '' || formState.service_id === '' || formState.amount === 0 || formState.startDate === '' || formState.paid === null || formState.paid <= 0) {
            toast.error('Please fill all the required fields')
            return
        }
        if (formState.amount <= 0) {
            toast.error('Amount must be greater than zero')
            return
        }
        const response = await AddSales(formState)
        if (response.id) {
            toast.success('Sale added successfully')
        }

    }
    return (
        <PageContainer>
            <PageHeader 
                title="Create a new diet plan" 
                description="Fields marked with * are required" 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <Card>
                    <CardHeader>
                        <CardTitle>Member Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label>
                                Member <span className="text-destructive">*</span>
                            </Label>
                            <ItemSelector data={members} valueKey="id" labelKey="name" onSelect={(value) => handleInputChange(value, "member_id")} placeholder="Select a member" searchPlaceholder="Search members..." onSelectGetRow={(row) => setSelected((prev: any) => ({ ...prev, member: row }))} />
                        </div>
                        
                        {selected.member.id && (
                            <div className="p-4 bg-muted/50 rounded-lg space-y-2 border">
                                <div className="flex justify-between items-center">
                                    <Label className="text-muted-foreground">Name</Label>
                                    <p className="font-medium">{selected.member.name}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <Label className="text-muted-foreground">Phone</Label>
                                    <p className="font-medium">{selected.member.phone}</p>
                                </div>
                            </div>
                        )}
                        
                        <div className="space-y-2">
                            <Label>
                                Date <span className="text-destructive">*</span>
                            </Label>
                            <div className="block">
                                <DatePickerDemo
                                    defaultDate={format(new Date(), 'dd-MM-yyyy')}
                                    onDateChange={(e) => handleInputChange(e, "startDate")}
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Diet Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Input
                                placeholder="Description"
                                type="text"
                                onChange={(e) => handleInputChange(e.target.value, "description")}
                            />
                        </div>
                        
                        <Separator />
                        
                        <RadioSelect
                            items={yesno}
                            defaultValue={false}
                            onSelect={(e) => console.log(e)}
                            title="Is diabetic?"
                            className="my-4"
                            itemClassName=""
                        />
                        <RadioSelect
                            items={yesno}
                            defaultValue={false}
                            onSelect={(e) => console.log(e)}
                            title="Blood pressure issue?"
                            className="my-4"
                            itemClassName=""
                        />

                        <div className="pt-6">
                            <Button className="w-full" onClick={handleOnSubmit}>
                                Create Diet Plan
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </PageContainer>
    )
}

export default page

const yesno = [
    {
        label: "Yes",
        value: true
    },
    {
        label: "No",
        value: false
    }
]


const frameworks = [
    {
      value: "atharva",
      label: "Next.js",
    },
    {
      value: "sveltekit",
      label: "SvelteKit",
    },
    {
      value: "nuxt.js",
      label: "Nuxt.js",
    },
    {
      value: "remix",
      label: "Remix",
    },
    {
      value: "astro",
      label: "Astro",
    },
    {
      value: "angular",
      label: "Angular",
    },
    {
      value: "vue",
      label: "Vue.js",
    },
    {
      value: "react",
      label: "React",
    },
    {
      value: "ember",
      label: "Ember.js",
    },
    {
      value: "gatsby",
      label: "Gatsby",
    },
    {
      value: "eleventy",
      label: "Eleventy",
    },
    {
      value: "solid",
      label: "SolidJS",
    },
    {
      value: "preact",
      label: "Preact",
    },
    {
      value: "qwik",
      label: "Qwik",
    },
    {
      value: "alpine",
      label: "Alpine.js",
    },
    {
      value: "lit",
      label: "Lit",
    },
  ]