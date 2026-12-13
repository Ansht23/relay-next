import "./style.css";
export const metadata = {
  title: "Relay",
  description:
    "Organize a release in three stages. Add tasks, advance or return them and remove finished work.",
};
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
