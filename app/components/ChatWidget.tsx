"use client";

import { useEffect } from "react";
import "@n8n/chat/style.css";
import "../chat.css";

export default function ChatWidget() {
  useEffect(() => {
    let chatInstance: any;
    let cancelled = false;

    import("@n8n/chat").then(({ createChat }) => {
      if (cancelled) return;
      chatInstance = createChat({
        webhookUrl: process.env.NEXT_PUBLIC_N8N_CHAT_URL!,
      });
    });

    return () => {
      cancelled = true;
      chatInstance?.unmount?.();
    };
  }, []);

  return null;
}




// "use client";

// import { useEffect } from "react";
// import "@n8n/chat/style.css";
// // import { createChat } from "@n8n/chat";
// import "../chat.css";

// // export default function ChatWidget() {
// //   useEffect(() => {
// //     const chat = createChat({
// //       webhookUrl: process.env.NEXT_PUBLIC_N8N_CHAT_URL!,
// //     });

// //     return () => chat?.unmount?.();
// //   }, []);
// export default function ChatWidget() {
//   useEffect(() => {
//     import("@n8n/chat").then(({ createChat }) => {
//       createChat({
//         webhookUrl: process.env.NEXT_PUBLIC_N8N_CHAT_URL!,
//       });
//     });
//   }, []);

//   return null;
// }
