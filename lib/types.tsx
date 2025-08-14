

export type PageDataType = number

export type SubtitleDataType = {
    [key: string]: any;
    name: string;
    active: string;
    inactive: string;
    idx: number;
    link: string;
    parentPos: number;
    permission?: string[];
    tabName?: string;
}
export type DashboardMenuType = {
    [key: string]: any;
    title: string;
    subtitles?: SubtitleDataType[]
}

export interface PaginationType {
    [key: string]: any;
    lastPage: number,
    currentPage: number,
    perPage: number
}

export type AppContextType = {
    [key: string]: any;
    userInfo: any;
    activeTab: PageDataType;
    activePage: PageDataType;
    activeSubMenu: any;
    dashboardMenuItems: DashboardMenuType[];
    handleActiveDashboardTab: (tab: number) => void;
    handleActiveSubMenu: (sub?: { page: string, desc: string }) => void;
    sideBarRef: React.RefObject<HTMLDivElement | null> | null;
    menuButtonRef: React.RefObject<HTMLButtonElement | null> | null;
    isMobileMenu: boolean;
    openSideBar: () => void;
    closeSideBar: () => void;
    handleSideBar: (event: React.MouseEvent<HTMLDivElement>) => void;
    dialogue: { text: string, result: boolean, path: string };
    handleDialogue: (text: string, result: boolean, path: string, action?: any) => void;
    isAuthed: boolean;
    handleAuth: (auth: boolean) => void;
    paginationData: PaginationType;
    pageLoading: boolean;
    handlePageLoading: (state: boolean) => void;
    week: any;
    dateRange: any;
    handleActiveRoute: (tab: number, page: number) => void;
    isDateSearchable: boolean;
    setIsDateSearchable: any;
    handleDateSearchable:(state: boolean)=>void;
    hasTabs: boolean;
    handleHasTabs:(state: boolean)=>void;

}

