"use client"
import ScrollToTop from "@/components/common/ScrollToTop";
import WhatsAppFloat from "@/components/common/WhatsAppFloat";
import { animationCreate } from "@/utils/animation";
import { ReactNode, useEffect } from "react";
import { ToastContainer } from "react-toastify";

type WrapperProps = {
  children: ReactNode;
  // false: a página renderiza o próprio botão de WhatsApp (landing page com mensagem da campanha)
  whatsappFloat?: boolean;
};

const Wrapper = ({ children, whatsappFloat = true }: WrapperProps) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      animationCreate();
    }, 100);

    return () => clearTimeout(timer);
  }, []);


  return (
    <>
      {children}
      {whatsappFloat && <WhatsAppFloat />}
      <ScrollToTop />
      <ToastContainer position="top-center" />
    </>
  );
};

export default Wrapper;
