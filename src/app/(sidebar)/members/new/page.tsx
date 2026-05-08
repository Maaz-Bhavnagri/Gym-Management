"use client";

import { DatePickerDemo } from "@/components/custom/date-picker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import React, { useState } from "react";
import { format, parse } from "date-fns";
import { AddMember, MemberInput } from "@/action/member.action";
import { toast } from "sonner";
import { Phone } from "lucide-react";
import { useLoading } from "@/hooks/use-loading";
import { capitalizeWords } from "@/lib/utils";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
type Gender = "male" | "female" | "other";

interface FormState {
  name: string;
  phone: string;
  email: string;
  gender: string;
  DOB: string;
  DOJ: string;
  address: string;
}

const page = () => {
  const { showLoading, hideLoading } = useLoading();
  const [formState, setFormState] = useState<MemberInput>({
    name: "",
    phone: 0,
    email: "@gmail.com",
    memberCode: "",
    gender: "other",
    DOB: "",
    DOJ: "",
    address: "Akola",
  });

  const handleInputChange = (e: any, field: keyof FormState) => {
    setFormState((prev) => ({ ...prev, [field]: e }));
  };

  const handleGenderChange = (value: Gender) => {
    setFormState((prev) => ({ ...prev, gender: value }));
  };

  const handleOnSubmit = async () => {
    showLoading();
    if (
      formState.name === "" ||
      formState.phone === null ||
      formState.DOB === "" ||
      formState.DOJ === ""
    ) {
      toast.error("Please fill all the required fields");
      return;
    }
    if (formState.phone.toString().length !== 10) {
      toast.error("Phone number must be 10 digits");
      return;
    }
    console.log("Form submitted with state:", formState);
    // db operation
    const response = await AddMember(formState);
    if (response.id) {
      toast.success("Member added successfully");
      setFormState({
        name: "",
        phone: 0,
        email: "@gmail.com",
        memberCode: "",
        gender: "other",
        DOB: "",
        DOJ: "",
        address: "Akola",
      });
      window.location.reload();
      hideLoading();
      return;
    }
    hideLoading();
    toast.error("Failed to add member");
    return;
  };

  return (
    <PageContainer>
      <PageHeader 
        title="Create a new member" 
        description="Fields marked with * are required" 
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>
                Name <span className="text-destructive">*</span>
              </Label>
              <Input
                placeholder="Name"
                type="text"
                style={{
                  textTransform: "capitalize",
                }}
                required
                value={formState.name}
                onChange={(e) => handleInputChange(capitalizeWords(e.target.value), "name")}
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>
                  Phone <span className="text-destructive">*</span>
                </Label>
                <Input
                  placeholder="Phone"
                  type="tel"
                  required
                  value={formState.phone}
                  onChange={(e) => handleInputChange(e.target.value, "phone")}
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  placeholder="Email"
                  type="email"
                  value={formState.email}
                  onChange={(e) => handleInputChange(e.target.value, "email")}
                />
              </div>
            </div>

            <fieldset className="space-y-4">
              <legend className="text-foreground text-sm leading-none font-medium">
                Gender <span className="text-destructive">*</span>
              </legend>
              <RadioGroup
                className="flex flex-wrap gap-2"
                value={formState.gender}
                onValueChange={handleGenderChange}
              >
                <div className="border-input has-data-[state=checked]:border-primary/50 relative flex flex-col items-start gap-4 rounded-md border p-3 shadow-xs outline-none">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem
                      value="female"
                      className="after:absolute after:inset-0"
                    />
                    <Label>Female</Label>
                  </div>
                </div>
                <div className="border-input has-data-[state=checked]:border-primary/50 relative flex flex-col items-start gap-4 rounded-md border p-3 shadow-xs outline-none">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem
                      value="male"
                      className="after:absolute after:inset-0"
                    />
                    <Label>Male</Label>
                  </div>
                </div>
                <div className="border-input has-data-[state=checked]:border-primary/50 relative flex flex-col items-start gap-4 rounded-md border p-3 shadow-xs outline-none">
                  <div className="flex items-center gap-2">
                    <RadioGroupItem
                      value="other"
                      className="after:absolute after:inset-0"
                    />
                    <Label>Other</Label>
                  </div>
                </div>
              </RadioGroup>
            </fieldset>

            <div className="space-y-2">
              <Label>
                Date of Birth <span className="text-destructive">*</span>
              </Label>
              <div className="block">
                <DatePickerDemo
                  defaultDate={formState.DOB}
                  onDateChange={(e) => handleInputChange(e, "DOB")}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Membership Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>
                Date of Join <span className="text-destructive">*</span>
              </Label>
              <div className="block">
                <DatePickerDemo
                  defaultDate={formState.DOJ}
                  onDateChange={(e) => handleInputChange(e, "DOJ")}
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label>Address</Label>
              <Input
                placeholder="Address"
                type="text"
                value={formState.address}
                onChange={(e) => handleInputChange(e.target.value, "address")}
              />
            </div>

            <div className="pt-6">
              <Button className="w-full" onClick={handleOnSubmit}>
                Create Member
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
};

export default page;
