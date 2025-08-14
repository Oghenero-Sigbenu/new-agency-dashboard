import { styled, TextField } from "@mui/material"
import { DashboardMenuType } from "./types"




const perPageCount = [
    {
        count: 10,
        label: "10 per page"
    },
    {
        count: 20,
        label: "25 per page"
    },
    // {
    //     count: 50,
    //     label:"50 per page"
    // },
    // {
    //     count: 100,
    //     label:"100 per page"
    // },
]

const CssTextField = styled(TextField)({
    '& .MuiInputBase-input': {
        color: '#0B4E78',
    },
    '& .MuiInputLabel-root': {
        color: '#E0E0E0',
        // fontWeight: "bold",
    },
    '& .MuiInputLabel-root.Mui-focused': {
        color: '#E0E0E0',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            border: "none",
        },
        '&:hover fieldset': {
            border: "none",
        },
        '&.Mui-focused fieldset': {
            border: "none",
        },
    },
})

const CssTextFieldTwo = styled(TextField)({
    '& .MuiInputBase-input': {
        color: '#25AAE1',
    },
    '& .MuiInputLabel-root': {
        // color: '#E0E0E0',
        fontWeight: "bold",
    },
    '& .MuiInputLabel-root.Mui-focused': {
        // color: '#E0E0E0',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            border: "none",
        },
        '&:hover fieldset': {
            border: "none",
        },
        // '&.Mui-focused fieldset': {
        //   border: "none",
        // },
    },
})


const dashboardMenu: DashboardMenuType[] = [
    {
        title: "Analytics",
        subtitles: [
            {
                name: "Agent Metrics",
                active: '/icons/agent-metrics.svg',
                inactive: '/icons/agent-metrics-inactive.svg',
                idx: 0,
                link: "/dashboard/analytics/agent-metrics",
                parentPos: 0
            },
            {
                name: "Loan Metrics",
                active: '/icons/loan-metrics.svg',
                inactive: '/icons/loan-metrics-inactive.svg',
                idx: 1,
                link: "/dashboard/analytics/loan-metrics",
                parentPos: 0
            },
        ],
    },
    {
        title: "System",
        subtitles: [
            {
                name: "User Management",
                active: '/icons/user-management.svg',
                inactive: '/icons/user-management-inactive.svg',
                idx: 0,
                link: "/dashboard/system/user-management",
                permission: ["USER_MANAGEMENT"],
                parentPos: 1
            },
            {
                name: "Configurations",
                active: '/icons/configurations.svg',
                inactive: '/icons/configurations-inactive.svg',
                idx: 1,
                link: "/dashboard/system/configuration",
                permission: ["CONFIGURATIONS"],
                parentPos: 1
            },
            {
                name: "Institutions",
                active: '/icons/institutions.svg',
                inactive: '/icons/institutions-inactive.svg',
                idx: 2,
                link: "/dashboard/system/institutions",
                permission: ["INSTITUTIONS"],
                parentPos: 1
            },
            {
                name: "Approvals",
                active: '/icons/approvals.svg',
                inactive: '/icons/approvals-inactive.svg',
                idx: 3,
                link: "/dashboard/system/approvals",
                permission: ["APPROVALS"],
                parentPos: 1
            },
        ],
    },
    {
        title: "Agency",
        subtitles: [
            {
                name: "Agent Management",
                active: '/icons/agent-management.svg',
                inactive: '/icons/agent-management-inactive.svg',
                idx: 0,
                link: "/dashboard/agency/agent-management",
                permission: ["VIEW_AGENT_MANAGEMENT", "EDIT_AGENT_MANAGEMENT"],
                parentPos: 2,
                tabName: "agencyTabs",
            },
            {
                name: "Customer Management",
                active: '/icons/customer-management.svg',
                inactive: '/icons/customer-management-inactive.svg',
                idx: 1,
                link: "/dashboard/agency/customer-management",
                permission: ["VIEW_CUSTOMER_MANAGEMENT", "EDIT_CUSTOMER_MANAGEMENT"],
                parentPos: 2
            },
            {
                name: "Value Added Services",
                active: '/icons/value-added-services.svg',
                inactive: '/icons/value-added-services-inactive.svg',
                idx: 2,
                link: "/dashboard/agency/vas",
                permission: ["VIEW_VALUE_ADDED_SERVICES", "EDIT_VALUE_ADDED_SERVICES"],
                parentPos: 2
            },
            {
                name: "Transactions",
                active: '/icons/transactions.svg',
                inactive: '/icons/transactions-inactive.svg',
                idx: 3,
                link: "/dashboard/agency/transactions",
                permission: ["VIEW_TRANSACTIONS", "EDIT_TRANSACTIONS"],
                parentPos: 2,
                tabName: "transactionTabs",
            },
            {
                name: "Settlement",
                active: '/icons/settlement.svg',
                inactive: '/icons/settlement-inactive.svg',
                idx: 4,
                link: "/dashboard/agency/settlements",
                permission: ["VIEW_SETTLEMENTS", "EDIT_SETTLEMENTS"],
                parentPos: 2
            },
            {
                name: "Reconciliation",
                active: '/icons/reconciliation.svg',
                inactive: '/icons/reconciliation-inactive.svg',
                idx: 5,
                link: "/dashboard/agency/reconciliations",
                permission: ["VIEW_RECONCILIATION", "EDIT_RECONCILIATION"],
                parentPos: 2
            },
            {
                name: "Payment",
                active: '/icons/payment.svg',
                inactive: '/icons/payment-inactive.svg',
                idx: 6,
                link: "/dashboard/agency/payment",
                permission: ["VIEW_PAYMENT", "EDIT_PAYMENT"],
                parentPos: 2
            },
            {
                name: "Revenue",
                active: '/icons/revenue-active.svg',
                inactive: '/icons/revenue-inactive.svg',
                idx: 7,
                link: "/dashboard/agency/revenue",
                permission: ["VIEW_PAYMENT", "EDIT_PAYMENT"],
                parentPos: 2
            },
            {
                name: "POS Terminals",
                active: '/icons/pos-terminals.svg',
                inactive: '/icons/pos-terminals-inactive.svg',
                idx: 8,
                link: "/dashboard/agency/pos-terminals",
                permission: ["VIEW_POS_TERMINAL", "EDIT_POS_TERMINAL"],
                tabName: "posTabs",
                parentPos: 2
            },
        ]
    },
    {
        title: "Insights and Reports",
        subtitles: [
            {
                name: "Reports",
                active: '/icons/report.svg',
                inactive: '/icons/reports-inactive.svg',
                idx: 0,
                link: "reports",
                permission: ["VIEW_REPORTS", "EDIT_REPORTS"],
                parentPos: 3
            },
        ]
    },
    {
        title: "Support",
        subtitles: [
            {
                name: "Ticket Management",
                active: '/icons/ticket-management.svg',
                inactive: '/icons/ticket-management-inactive.svg',
                idx: 0,
                link: "/dashboard/support/ticket-management",
                permission: ["EDIT_TICKET_MANAGEMENT"],
                tabName: "ticketTabs",
                parentPos: 4
            },
            {
                name: "Bulk Notification",
                active: '/icons/bulk-notification.svg',
                inactive: '/icons/bulk-notification-inactive.svg',
                idx: 1,
                link: "/dashboard/support/bulk-notification",
                permission: ["EDIT_BULK_NOTIFICATION"],
                parentPos: 4
            },
            {
                name: "Audits",
                active: '/icons/audits.svg',
                inactive: '/icons/audits-inactive.svg',
                idx: 2,
                link: "/dashboard/support/audits",
                permission: ["EDIT_AUDITS"],
                parentPos: 4
            },
            {
                name: "AML Audits",
                active: '/icons/audits.svg',
                inactive: '/icons/audits-inactive.svg',
                idx: 3,
                link: "/dashboard/support/aml-audits",
                permission: ["EDIT_AUDITS"],
                parentPos: 4
            },
        ]
    },
    {
        title: "Loans",
        subtitles: [
            {
                name: "Loan Performance",
                active: '/icons/loan-performance.svg',
                inactive: '/icons/loan-performance-inactive.svg',
                idx: 0,
                link: "/dashboard/loans",
                permission: ["VIEW_TRANSACTIONS", "EDIT_TRANSACTIONS"],
                parentPos: 5
            },
            {
                name: "Credit Call",
                active: '/icons/credit-call.svg',
                inactive: '/icons/credit-call-inactive.svg',
                idx: 1,
                link: "credit-call",
                parentPos: 5
            },
        ]
    },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]



const agencyPageTabs: {
    [key: string]: any
} = {
    agencyTabs: [
        {
            name: "Agents",
            url: "/dashboard/agency/agent-management/agents"
        },
        {
            name: "New Agents",
            url: "/dashboard/agency/agent-management/new-agents"
        },
        {
            name: "KYC Pending Approvals",
            url: "/dashboard/agency/agent-management/pending-approvals"
        },
    ],
    loanTabs: [
        {
            name: "All Loans",
            url: "/dashboard/loans"
        },
        {
            name: "Loan Metrics",
            url: "/dashboard/loans/loan-metrics"
        },
    ],
    transactionTabs: [
        {
            name: "All Transactions",
            url: "/dashboard/agency/transactions"
        },
        {
            name: "Withdrawals",
            url: "/dashboard/agency/transactions/withdrawals"
        },
        {
            name: "Deposits",
            url: "/dashboard/agency/transactions/deposits"
        },
        {
            name: "Utilities",
            url: "/dashboard/agency/transactions/utilities"
        },
        {
            name: "Wallet Fundings",
            url: "#"
        },
    ],
    ticketTabs: [
        {
            name: "Open Tickets",
            url: "/dashboard/support/ticket-management"
        },
        {
            name: "Answered Tickets",
            url: "/dashboard/support/ticket-management/answered-tickets"
        },
        {
            name: "Closed Tickets",
            url: "/dashboard/support/ticket-management/closed-tickets"
        },
        {
            name: "Ticket Metrics",
            url: "/dashboard/support/ticket-management"
        }
    ],
    PosTabs: [
        {
            name: "Requests",
            url: "/dashboard/agency/pos-terminals"
        },
        {
            name: "Inventory",
            url: "/dashboard/agency/pos-terminals/inventory"
        }
    ]
}






export {
    perPageCount,
    CssTextField,
    CssTextFieldTwo,
    dashboardMenu,
    months,
    agencyPageTabs
}