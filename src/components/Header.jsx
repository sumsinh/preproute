function Header() {
  return (
    <div className="bg-white border-b h-16 flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold">
        Test Management
      </h2>

      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center">
          A
        </div>
      </div>
    </div>
  );
}

export default Header;