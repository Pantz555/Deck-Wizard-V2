"use client"
import { Button } from "@/components/ui/button"
import { ChevronsRight, ChevronsLeft, Palette, Wand2, BarChartBig, FileText } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn } from "@/lib/utils"

export function RightSidebar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (isOpen: boolean) => void }) {
  return (
    <div className="relative h-full w-full flex flex-col transition-all duration-300 ease-in-out">
      <Button
        variant="ghost"
        size="icon"
        className="absolute -left-10 top-4 z-10 bg-warm-white shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <ChevronsRight className="h-5 w-5" /> : <ChevronsLeft className="h-5 w-5" />}
      </Button>
      <div className={cn("h-full w-full p-4 overflow-y-auto", !isOpen && "hidden")}>
        <h3 className="text-lg font-semibold mb-4">Contextual Tools</h3>
        <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <Palette className="mr-2 h-4 w-4" /> Style
            </AccordionTrigger>
            <AccordionContent>Styling controls for the selected element will appear here.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>
              <Wand2 className="mr-2 h-4 w-4" /> AI Suggestions
            </AccordionTrigger>
            <AccordionContent>AI-powered suggestions based on your content will appear here.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>
              <BarChartBig className="mr-2 h-4 w-4" /> Business Intel
            </AccordionTrigger>
            <AccordionContent>Relevant analytics and performance metrics will appear here.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-4">
            <AccordionTrigger>
              <FileText className="mr-2 h-4 w-4" /> Content
            </AccordionTrigger>
            <AccordionContent>Content management tools for text, images, and more will appear here.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
