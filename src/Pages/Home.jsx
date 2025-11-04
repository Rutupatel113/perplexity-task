import React from "react";
import Sidebar from "../Components/Sidebar";
import HeaderBar from "../Components/HeaderBar";
import ChatArea from "../Components/ChatArea";
import ChatInput from "../Components/ChatInput";

const Home = () => {
  return (
    <div className="flex h-screen bg-black overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <HeaderBar />
        <ChatArea />
        <ChatInput />
      </div>
    </div>
  );
};

export default Home;
