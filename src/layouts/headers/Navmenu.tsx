import menu_data from "@/data/menu-data";
import Image from "next/image";
import Link from "next/link";

export default function Navmenu() {
  return (
    <>
      <ul>
        {menu_data.map((item) => (
          <li key={item.id} className="has-dropdown active menu-thumb">
            <Link href={item.link}>
              {item.title} {" "}
              {item.has_dropdown && (
                <i className="fas fa-angle-down"></i>
              )}
            </Link>
            {item.is_home_menu && (
              <ul className="submenu has-homemenu">
                <li>
                  <div className="homemenu-items">
                    {item.sub_menus.map((sub_item, index) => (
                      <div key={index} className="homemenu">
                        <Link href={sub_item.link} className="homemenu-thumb d-center px-2">
                          <Image src={`/${sub_item.img}`} width={410} height={410} alt="img" />
                          <span className="demo-button d-center py-2 px-3 p1-bg">
                            <span className="white">{sub_item.title}</span>
                          </span>
                        </Link>
                      </div>
                    ))}
                  </div>
                </li>
              </ul>
            )}
            {item.has_dropdown && !item.is_home_menu && (
              <ul className="submenu">
                {item.sub_menus && item.sub_menus.map((sub_item, index) => (
                  <li key={index}>
                    <Link href={sub_item.link}>{sub_item.title}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}
