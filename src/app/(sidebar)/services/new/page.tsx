"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import React, { useState } from "react"

import { toast } from "sonner"
import { AddService, ServiceInput } from "@/action/service.action"
import { PageContainer } from "@/components/layout/page-container"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"



const page = () => {
  const [formState, setFormState] = useState<ServiceInput>({
    name: "",
    description: "",
    price: 0,
    duration: 0
  })

  const handleInputChange = (
    e: any,
    field: keyof ServiceInput
  ) => {
    setFormState((prev) => ({ ...prev, [field]: e }))
  }


  const handleOnSubmit = async () => {
    // console.log(formState)
    if(formState.name === "" || formState.price === null || formState.duration === null) {
      toast.error("Please fill all the required fields")
      return
    }
    if(formState.price <= 0 || formState.duration <= 0) {
      toast.error("Price and duration must be greater than zero")
      return
    }
    
    // console.log("Form submitted with state:", formState)
    // db operation
    const response = await AddService(formState)
    // console.log(response)
    if(response.id){
      setFormState({
        name: "",
        description: "",
        price: 0,
        duration: 0
      })
      toast.success("Service added successfully")
    }
  }

  return (
    <PageContainer>
      <PageHeader 
        title="Create a new service" 
        description="Fields marked with * are required" 
      />
      
      <div className="max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Service Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                placeholder="Name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => handleInputChange(e.target.value, "name")}
              />
            </div>
            
            <div className="space-y-2">
              <Label>
                Description 
              </Label>
              <Input
                placeholder="Description"
                type="text"
                required
                value={formState.description}
                onChange={(e) => handleInputChange(e.target.value, "description")}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  Price <span className="text-destructive">*</span>
                </Label>
                <Input
                  placeholder="Price"
                  type="number"
                  value={formState.price}
                  onChange={(e) => handleInputChange(e.target.value, "price")}
                />
              </div>
              <div className="space-y-2">
                <Label>
                  Duration in months <span className="text-destructive">*</span>
                </Label>
                <Input
                  placeholder="Duration"
                  type="number"
                  value={formState.duration}
                  onChange={(e) => handleInputChange(e.target.value, "duration")}
                />
              </div>
            </div>

            <div className="pt-6">
              <Button className="w-full" onClick={handleOnSubmit}>
                Create Service
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  )
}

export default page