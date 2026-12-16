import {
    Menu,
    Bell,
    Search
} from "lucide-react";

function Navbar({
    title,
    setMobileOpen
}) {

    return (

        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-5 lg:px-8 sticky top-0 z-30">

            <div className="flex items-center gap-4">

                <button
                    onClick={() =>
                        setMobileOpen(true)
                    }
                    className="lg:hidden p-2 rounded-lg hover:bg-slate-100"
                >
                    <Menu size={23} />
                </button>


                <div>

                    <h1 className="text-xl font-bold text-slate-900">
                        {title}
                    </h1>

                    <p className="text-xs text-slate-400 hidden sm:block">
                        WorkFlow Pro
                    </p>

                </div>

            </div>


            <div className="flex items-center gap-3">

                <button className="hidden md:flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500">
                    <Search size={19} />
                </button>


                <button className="relative h-10 w-10 flex items-center justify-center rounded-xl hover:bg-slate-100 text-slate-500">

                    <Bell size={19} />

                    <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full" />

                </button>


                <div className="hidden sm:flex items-center gap-2 pl-3 border-l border-slate-200">

                    <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm">

                        {JSON.parse(
                            localStorage.getItem("user")
                        )?.name
                            ?.charAt(0)
                            ?.toUpperCase() || "U"}

                    </div>

                </div>

            </div>

        </header>

    );
}

export default Navbar;