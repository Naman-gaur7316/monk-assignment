import { useState } from "react";
import "./App.css";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { Button } from "./components/ui/button";
import BlogList from "./components/Blog/BlogList";
import BlogDetails from "./components/Blog/BlogDetails";
import BlogUpload from "./components/Blog/BlogUpload";

function App() {
  const [toggleMode, setToggleMode] = useState(false);
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [openList, setOpenList] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="min-h-screen max-h-screen overflow-hidden w-full bg-gray-100 flex flex-col relative">
      <header className="w-full bg-white shadow-sm sticky top-0 z-40 ">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between">
          <div className="font-bold text-xl">Blog</div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setOpenModal(true)}>
              Create Blog
            </Button>
            
            <Button
              onClick={() => setOpenList(!openList)}
              className="p-2 lg:hidden"
            >
              <Menu />
            </Button>
          </div>
        </div>
      </header>
      <main className="relative flex-1 overflow-x-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 container mx-auto px-4 py-3">
          <div
            className={`fixed h-full bg-white top-0 left-0 z-50 lg:rounded-xl max-w-64 lg:max-w-xl lg:w-full shadow-md px-4 lg:px-2 py-5 transform transition-transform duration-300 ease-in-out
              ${openList ? "translate-x-0" : "-translate-x-full"}
              lg:static lg:translate-x-0 lg:h-[calc(100vh-7rem)]`}
          >
            {/* <div className="mb-3 text-right sm:hidden block"><Button onClick={() => setOpenList(false)}><X /></Button></div> */}
            <div className={`h-full overflow-y-auto `}>
              <BlogList
                selectedBlogId={selectedBlogId}
                onSelectBlog={setSelectedBlogId}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <BlogDetails blogId={selectedBlogId} />
          </div>
        </div>
      </main>
      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />

          <div className="relative w-full p-4 max-w-2xl mx-4 rounded-2xl bg-background/90 backdrop-blur-xl shadow-2xl border border-border">
            <div className="text-right mb-2">
              <button
              onClick={() => setOpenModal(false)}
              className=" rounded-full p-2
        text-muted-foreground hover:text-foreground
        hover:bg-muted transition"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            </div>
            <BlogUpload />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
