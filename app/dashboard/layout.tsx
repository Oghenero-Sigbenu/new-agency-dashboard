"use client"
import DashboardLayout from "@/components/DashboardLayout"
import { AppContext } from "@/components/Provider"


export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <section>
            <DashboardLayout>
                {children}
            </DashboardLayout>
        </section>
    )
}