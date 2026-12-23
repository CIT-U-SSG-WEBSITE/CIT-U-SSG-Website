"use client";

import React, { useState } from 'react';
import {Button} from "@/components/ui/Button";
import {Send, MapPin} from "lucide-react";
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";

function GotQuestions() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const idNumber = String(formData.get("id_number") || "").trim();
    const course = String(formData.get("course") || "").trim();
    const year = String(formData.get("year") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!email || !message) {
      setStatusMessage("Please enter your institutional email and message.");
      return;
    }

    const subject = encodeURIComponent(
      `[SSG Portal Inquiry] ${course || "Student"} (${idNumber || "CIT-U"})`
    );
    const body = encodeURIComponent(
      [
        `Institutional Email: ${email}`,
        idNumber ? `ID Number: ${idNumber}` : null,
        course ? `Course: ${course}` : null,
        year ? `Year: ${year}` : null,
        "",
        "Message:",
        message,
      ]
        .filter((line) => line !== null)
        .join("\n")
    );

    window.open(`mailto:ssg@cit.edu?subject=${subject}&body=${body}`, "_blank", "noopener,noreferrer");
    setStatusMessage("Email draft prepared for ssg@cit.edu.");
  };

  return (
    <section className="w-full max-w-[1320px] flex flex-col lg:flex-row gap-10 sm:gap-16 px-4 sm:px-8 md:px-12 lg:px-20">
      <div className="flex flex-col max-w-[480px] gap-6 sm:gap-8">
        <div className="flex flex-col gap-2">
          <span className="font-serif text-2xl sm:text-3xl font-bold">Got questions? We’ve got answers.</span>
          <span>Whether you’ve got a concern, a suggestion, or just want to connect, we here for you.
            </span>
        </div>
        <div className="flex gap-4">
          <MapPin size={32}/>
          <div className="flex flex-col gap-1">
            <span className="text-xl font-serif">Our office</span>
            <span>RTL204, Cebu Institute of Technology University, N. Bacalso Avenue, Cebu City, Philippines</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col p-5 sm:p-7 gap-6 sm:gap-8 rounded-3xl bg-near-white shadow-md w-full text-dark-neutral">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 w-full">
            <Label htmlFor="email" className="!text-sm !font-normal ml-1">Institutional email</Label>
            <Input id="email" name="email" type="email" required className="rounded-lg !bg-light-neutral h-10"/>
          </div>
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="flex flex-col gap-2 w-full">
              <Label htmlFor="id_number" className="!text-sm !font-normal ml-1">ID number</Label>
              <Input id="id_number" name="id_number" className="rounded-lg !bg-light-neutral h-10"/>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <Label htmlFor="course" className="!text-sm !font-normal ml-1">Course</Label>
              <Input id="course" name="course" className="rounded-lg !bg-light-neutral h-10"/>
            </div>
            <div className="flex flex-col gap-2 w-full">
              <Label htmlFor="year" className="!text-sm !font-normal ml-1">Year</Label>
              <Input id="year" name="year" className="rounded-lg !bg-light-neutral h-10"/>
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full">
            <Label htmlFor="message" className="!text-sm !font-normal ml-1">Message</Label>
            <Textarea
              id="message"
              name="message"
              required
              className="rounded-lg !bg-light-neutral min-h-[80px] p-2"
              rows={4}
              placeholder="Type your message here..."
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <Button type="submit" variant="default" className="w-fit">
            Send message
            <Send />
          </Button>
          {statusMessage && (
            <span className="text-sm text-dark-neutral/75" role="status">
              {statusMessage}
            </span>
          )}
        </div>
      </form>
    </section>
  );
}

export default GotQuestions;
