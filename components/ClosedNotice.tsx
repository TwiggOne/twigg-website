// Shown in place of every page that used to send people to the Twigg app.
// Twigg closed on 24 December 2026 and all data is deleted by 31 December 2026.

export const CLOSED_TITLE = "Twigg has closed";
export const CLOSED_MESSAGE =
  "Thank you for trusting Twigg. All your data will be permanently deleted by 31 December 2026.";

export default function ClosedNotice() {
  return (
    <main className="min-h-screen flex items-center justify-center px-[24px] pt-[140px] pb-[100px]">
      <div className="max-w-[640px] w-full bg-[#FDF9F0] text-[#152D23] rounded-[20px] px-[28px] sm:px-[48px] py-[40px] sm:py-[56px] text-center">
        <h1 className="text-[32px] sm:text-[44px] font-semibold font-bricolage leading-[110%]">
          {CLOSED_TITLE}
        </h1>
        <p className="mt-[20px] text-[16px] sm:text-[18px] leading-[150%]">
          {CLOSED_MESSAGE}
        </p>
        <p className="mt-[16px] text-[16px] sm:text-[18px] leading-[150%]">
          Questions? Write to{" "}
          <a
            href="mailto:contact@twigg.one"
            className="underline text-[#9A760B] hover:text-[#BC9313]"
          >
            contact@twigg.one
          </a>
          .
        </p>
      </div>
    </main>
  );
}
