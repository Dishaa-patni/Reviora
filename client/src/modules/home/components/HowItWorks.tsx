import { useRef, useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { FileText, Link2, Upload , X } from "lucide-react";
import { useNavigate } from "react-router-dom";

type HowItWorksProps = {
    howItWorksRef: React.RefObject<HTMLElement | null>;
  };

const HowItWorks = ({howItWorksRef }:HowItWorksProps) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pastedLink, setPastedLink] = useState("");
  const navigate = useNavigate()

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setSelectedFile(file);
  };

  const handleFileChangeCheck = ()=>{
    fileInputRef.current?.click();
  }
  const handleRemoveFile = ()=>{
    setSelectedFile(null)
  }

  const handleStartRevision = ()=>{
    navigate("/loading")
  }

  return (
    <section ref= {howItWorksRef} id="how-it-works" className="bg-[#FAFAFD] py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-[#6B657D]">
            How It Works
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-[#0F0C1B] md:text-5xl">
            Transform Your Study Material
          </h2>
        </div>

        <div className="mx-auto w-full max-w-3xl rounded-[2rem] border border-[#E5E1F0] bg-white p-6 shadow-xl md:p-8">
          <Tabs.Root defaultValue="upload">
            <Tabs.List className="mb-8 grid grid-cols-2 rounded-full bg-[#F4F0FF] p-1">
              <Tabs.Trigger
                value="upload"
                className="rounded-full px-5 py-3 text-sm font-medium text-[#6B657D] transition-all data-[state=active]:bg-[#B19CD9] data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                Upload File
              </Tabs.Trigger>

              <Tabs.Trigger
                value="link"
                className="rounded-full px-5 py-3 text-sm font-medium text-[#6B657D] transition-all data-[state=active]:bg-[#B19CD9] data-[state=active]:text-white data-[state=active]:shadow-md"
              >
                Paste Link
              </Tabs.Trigger>
            </Tabs.List>

          <Tabs.Content value = "upload">
          <div className="rounded-3xl border-2 border-dashed border-[#D8C8F0] bg-[#FAFAFD] px-6 py-14 text-center">
    <input
      ref={fileInputRef}
      type="file"
      accept=".pdf,.txt,.doc,.docx"
      onChange={handleFileChange}
      className="hidden"
    />

    {!selectedFile? (
    <>
     <Upload className="mx-auto mb-5 h-12 w-12 text-[#B19CD9]" />

<h3 className="text-lg font-semibold text-[#0F0C1B]">
  Drag and drop your file here
</h3>

<p className="mt-2 text-sm text-[#6B657D]">or</p>

<button
type = "button"
onClick={handleFileChangeCheck}
className="mt-5 rounded-full bg-[#B19CD9] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#9D84C7] cursor-pointer"
>
    Browse File
</button>
    </>
    ):(
<>

<FileText className="mx-auto mb-4 h-12 w-12 text-[#B19CD9]" />

<p className="text-sm text-[#6B657D]">Selected file</p>

<h3 className="mt-2 text-lg font-semibold text-[#0F0C1B]">
  {selectedFile.name}
</h3>


<div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleFileChangeCheck}
            className="rounded-full bg-[#B19CD9] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#9D84C7] cursor-pointer"
          >
            Change File
          </button>

          <button
            type="button"
            onClick={handleRemoveFile}
            className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-100 cursor-pointer"
          >
            <X size={16} />
            Remove
          </button>
        </div>
</>
    )}
    </div>
          </Tabs.Content>

            <Tabs.Content value="link">
              <div className="rounded-3xl border border-[#E5E1F0] bg-[#FAFAFD] p-6">
                <label className="mb-3 block text-sm font-medium text-[#0F0C1B]">
                  Paste your study material link
                </label>

                <div className="relative">
                  <Link2 className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B657D]" />

                  <input
                    type="url"
                    value={pastedLink}
                    onChange={(event) => setPastedLink(event.target.value)}
                    placeholder="https://example.com/your-notes"
                    className="w-full rounded-2xl border border-[#E5E1F0] bg-white py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#B19CD9] focus:ring-2 focus:ring-[#B19CD9]/30"
                  />
                </div>
              </div>
            </Tabs.Content>
          </Tabs.Root>

          <button onClick={handleStartRevision} className="mt-8 w-full rounded-full bg-[#0F0C1B] py-4 font-medium text-white shadow-lg transition-all duration-300 hover:scale-[1.01] hover:shadow-xl cursor-pointer">
            Start Revision
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;