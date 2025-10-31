import { Avatar, Dropdown, Space } from "antd";
import type { MenuProps } from "antd";
import React from "react";
import Ava from "@/assets/images/ava.png";
import { useAuth } from "@/hooks/useAuth";
import Logo from "@/assets/images/logo.svg";

const items: MenuProps["items"] = [
  {
    label: <p>Đăng xuất</p>,
    key: "LOGOUT",
  },
];

const Header: React.FC = () => {
  const { logout } = useAuth();
  
  const menuProps = {
    items,
    onClick: logout,
  };

  return (
    <header className="bg-white z-100 fixed top-0 left-0 w-full flex justify-between items-center gap-2 h-[59px] px-4 py-[16px] border-b z-[100]">
      <div className="flex items-center gap-6 ml-5">
        <img src={Logo} alt="Logo" className="w-[50px]"/>
        <div className="text-[20px] font-[500]">Base CMS</div>
      </div>
      <div className="flex gap-3 items-center">
        <Dropdown menu={menuProps}>
          <Space className="flex gap-[6px] items-center cursor-pointer">
            <Avatar size={36} src={Ava}></Avatar>
          </Space>
        </Dropdown>
      </div>
    </header>
  );
};

export default Header;
