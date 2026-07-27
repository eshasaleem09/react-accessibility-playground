import { useRef, useState } from "react";

const tabs = [
  {
    id: "home",
    label: "Home",
    content: "Welcome to the Home tab.",
  },
  {
    id: "about",
    label: "About",
    content: "This is the About tab.",
  },
  {
    id: "contact",
    label: "Contact",
    content: "This is the Contact tab.",
  },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let newIndex = index;

    switch (event.key) {
      case "ArrowRight":
        newIndex = (index + 1) % tabs.length;
        break;

      case "ArrowLeft":
        newIndex = (index - 1 + tabs.length) % tabs.length;
        break;

      case "Home":
        newIndex = 0;
        break;

      case "End":
        newIndex = tabs.length - 1;
        break;

      case "Enter":
      case " ":
        setActiveTab(index);
        return;

      default:
        return;
    }

    event.preventDefault();
    setActiveTab(newIndex);
    tabRefs.current[newIndex]?.focus();
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <div role="tablist" aria-label="Example Tabs">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={activeTab === index}
            aria-controls={`panel-${tab.id}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            style={{
              padding: "10px 20px",
              marginRight: "10px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${tabs[activeTab].id}`}
        aria-labelledby={`tab-${tabs[activeTab].id}`}
        style={{
          marginTop: "20px",
          padding: "20px",
          border: "1px solid gray",
        }}
      >
        {tabs[activeTab].content}
      </div>
    </div>
  );
}