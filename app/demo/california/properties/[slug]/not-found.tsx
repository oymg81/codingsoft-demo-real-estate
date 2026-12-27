import Link from "next/link";

export default function PropertyNotFound() {
  return (
    <div className="py-24 px-4 sm:px-6 text-center max-w-xl mx-auto">
      <p className="text-xs font-semibold tracking-[0.24em] uppercase text-[#6D4E1B] mb-2">
        Demo Listing Unavailable
      </p>
      <h1 className="font-serif text-4xl text-[#1F1C1A] mb-4">
        This demo property could not be found
      </h1>
      <p className="text-sm text-[#544C45] leading-relaxed mb-8">
        The requested sample listing does not exist in the Southern California
        demonstration catalog. Browse all 12 fictional demo homes below.
      </p>
      <Link
        href="/demo/california/properties"
        className="inline-flex items-center justify-center min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.2em] uppercase px-8 py-3.5 transition-colors duration-200"
      >
        Browse All Demo Properties
      </Link>
    </div>
  );
}
