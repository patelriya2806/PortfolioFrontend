interface Project {
    id: number; 
    title: string;
    description?: string;
    technologies?: { category: string, items: string[] }[];
    url?: string;
}