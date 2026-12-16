"use client";
import { useParams } from "next/navigation";
import ExamRunner from "@/components/ExamRunner";

export default function ExamPage() {
  const { id } = useParams();
  return <ExamRunner id={id} />;
}
