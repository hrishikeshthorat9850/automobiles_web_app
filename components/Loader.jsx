export default function Loader(){
    return(
        <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
            <div className="relative flex items-center justify-center">
                <div className="absolute inline-flex h-20 w-20 rounded-full bg-blue-400 opacity-75 animate-ping"></div>
                <div className="relative inline-flex h-20 w-20 rounded-full bg-blue-600"></div>
            </div>
        </div>
    )
}