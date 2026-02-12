export default function Footer() {
  return (
    <footer className="border-t border-brand-dark bg-brand-darkest py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 text-center text-sm text-brand-gray">
        <p>&copy; {new Date().getFullYear()} Ho&rsquo;okele Systems. All rights reserved.</p>
        <p>Maui, Hawaii&ensp;&middot;&ensp;IT Infrastructure&ensp;&middot;&ensp;Cybersecurity&ensp;&middot;&ensp;Fractional CTO</p>
      </div>
    </footer>
  );
}
