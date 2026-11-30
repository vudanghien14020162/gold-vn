// import React from "react";
// import { MENU_ITEMS } from "../../utils/constants";
// import "./BottomNav.css";

// export default function BottomNav({ activePage, onNavigate }) {
//   return (
//     <footer className="bottom-nav">
//       {MENU_ITEMS.map((item) => (
//         <button
//           key={item.path}
//           type="button"
//           className={activePage === item.path ? "bottom-active" : ""}
//           onClick={() => onNavigate(item.path)}
//         >
//           {item.label}
//         </button>
//       ))}
//     </footer>
//   );
// }

import React from "react";
import { MENU_ITEMS } from "../../utils/constants";
import "./BottomNav.css";

export default function BottomNav({ activePage, onNavigate }) {
  return (
    <footer className="bottom-nav">
      <nav className="bottom-nav__container" aria-label="Điều hướng chính">
        {MENU_ITEMS.map((item) => {
          const isActive = activePage === item.path;
          return (
            <button
              key={item.path}
              type="button"
              className={`bottom-nav__item ${isActive ? "bottom-active" : ""}`}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onNavigate(item.path)}
            >
              <span className="bottom-nav__label" data-text={item.label}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </footer>
  );
}