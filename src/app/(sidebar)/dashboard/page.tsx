import { AppSidebar } from "@/components/app-sidebar"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { SectionCards } from "@/components/section-cards"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import data from "./data.json"
import PendingPayments from "../sales/pending-payments/PendingPayments"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GetSalesWithPendingAmount } from "@/action/sales.action"
import { PageContainer } from "@/components/layout/page-container"
import { PageHeader } from "@/components/layout/page-header"

export default async function Page() {
  return (
    <PageContainer>
      <PageHeader title="Dashboard" description="Overview of your gym's performance" />
      <SectionCards />
      <div className="pt-4">
        <PendingPayments />
      </div>
      <div className="pt-4">
        {/* <ChartAreaInteractive /> */}
      </div>
      {/* <DataTable data={data} /> */}
    </PageContainer>
  )
}
