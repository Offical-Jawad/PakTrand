import React from 'react';
import { Outlet } from 'react-router-dom';
import Scallop from '../components/Scallop';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';
import AskButton from '../components/AskButton';
import Toast from '../components/Toast';
import CitySelectorModal from '../components/CitySelectorModal';

export const MainLayout = () => {
  return (
    <>
      <Scallop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <AskButton />
      <Toast />
      <CitySelectorModal />
    </>
  );
};

export const Layout = MainLayout;
export default MainLayout;
