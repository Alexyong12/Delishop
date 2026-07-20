import Link from 'next/link'
export default function NotFound() {
      return (
            <div className={'w-full flex justify-center items-center flex-col h-screen'}>
                  <h2 className={'text-[18px] font-medium'}>Not Found</h2>
                  <p>Could not find requested resource</p>
                  <Link href="/" className={'underline'}>
                        Return Home
                  </Link>
            </div>
      );
};