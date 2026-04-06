const Footer = () => {
  const getCurrentYear = () => {
    return new Date().getFullYear();
  };

  return (
    <>
      {/* <footer className="fixed right-0 bottom-0 left-0 flex justify-center flex-col items-center z-10 py-2 print:hidden bg-white"> */}
      <footer className=" flex justify-center flex-col items-center z-10 py-2 print:hidden bg-white">
        <div className="flex flex-col xl:flex-row items-center text-[10px] mt-1 gap-1 ">
          &copy; {getCurrentYear()} All rights reserved.
        </div>
      </footer>
    </>
  );
};

export default Footer;
