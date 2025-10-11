export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className=" w-full min-h-screen justify-center items-center ">
      {children}
    </div>
  );
}
