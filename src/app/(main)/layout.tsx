import { validateRequest } from "@/auth";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import SessionProvider from "./SessionProvider";
import Navbar from "./Navbar";
import MenuBar from "@/components/MenuBar";
import PostEditor from "@/components/posts/editor/PostEditor";
import ForYouFeed from "./ForYouFeed";
import MyTrendsSidebar from "@/components/MyTrendsSidebar";

export default async function Layout({ children }: { children: ReactNode }) {
  const session = await validateRequest();
  if (!session.user) {
    redirect("/login");
  }

  return (
    <SessionProvider value={session}>
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <div className="mx-auto flex w-full max-w-7xl grow gap-5 p-5">
          <MenuBar className="sticky top-[5.25rem] h-fit hidden sm:block flex-none space-y-3 rounded-2xl bg-card px-3 py-5 lg:px-5 shadow-sm xl:w-80"/>

          <div className="w-full min-w-0 space-y-5"><PostEditor />
      <ForYouFeed /> 
      </div>
      <MyTrendsSidebar/>
                  <MenuBar className="sticky bottom-0 flex w-full justify-center gap-5 border-t bg-card p-3 sm:hidden "/>
        </div>
      </div>
    </SessionProvider>
  );
}
