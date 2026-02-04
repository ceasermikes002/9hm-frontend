"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { toast } from "sonner"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Send, MapPin, Building2, Stethoscope, Shield, Upload, X } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { useState } from "react"
import AddressAutocomplete from "@/components/form/AddressAutocomplete"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Hospital name must be at least 2 characters.",
  }),
  address: z.string().min(5, {
    message: "Address must be at least 5 characters.",
  }),
  type: z.enum(["Federal", "State", "Private", "Teaching"]),
  equipment: z.array(z.string()).refine((value) => value.length > 0, {
    message: "You must select at least one available equipment or service.",
  }),
  contributorName: z.string().optional(),
  notes: z.string().optional(),
  images: z.array(z.instanceof(File)).optional(),
})

const EQUIPMENT_OPTIONS = [
  { id: "MRI Machine", label: "MRI Machine" },
  { id: "ICU Beds", label: "ICU Beds" },
  { id: "Snake Antivenom", label: "Snake Antivenom" },
  { id: "Rabies Vaccine", label: "Rabies Vaccine" },
  { id: "Oxygen", label: "Oxygen" },
  { id: "Blood Bank", label: "Blood Bank" },
  { id: "CT Scan", label: "CT Scan" },
  { id: "Ventilator", label: "Ventilator" },
]

export default function SubmitPage() {
  const router = useRouter()
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      address: "",
      equipment: [],
      contributorName: "",
      notes: "",
      images: [],
    },
  })

  // Handle Image Upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, fieldChange: (value: File[]) => void) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      fieldChange(filesArray);

      // Create previews
      const newPreviews = filesArray.map(file => URL.createObjectURL(file));
      setPreviewImages(prev => {
        // cleanup old previews to avoid memory leaks
        prev.forEach(url => URL.revokeObjectURL(url)); 
        return newPreviews;
      });
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, this would send data to the backend API
    console.log(values)
    
    toast.success("Contribution Submitted", {
      description: "Thank you! Your update has been sent for verification.",
    })
    
    // Simulate delay before redirect
    setTimeout(() => {
        router.push("/")
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Map
        </Link>

        <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">Contribute Data</h1>
            <p className="text-gray-500">Help improve healthcare visibility by adding or updating hospital information.</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Section 1: Hospital Details */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Building2 className="w-5 h-5 text-blue-600" />
                        Hospital Information
                    </CardTitle>
                    <CardDescription>Basic details about the facility.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Hospital Name</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. National Hospital Abuja" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    
                    <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Type</FormLabel>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                {["Federal", "State", "Private", "Teaching"].map((type) => (
                                    <div 
                                        key={type}
                                        className={`
                                            cursor-pointer rounded-md border p-3 text-center text-sm transition-all
                                            ${field.value === type 
                                                ? 'border-blue-600 bg-blue-50 text-blue-700 font-medium' 
                                                : 'border-gray-200 hover:bg-gray-50'}
                                        `}
                                        onClick={() => field.onChange(type)}
                                    >
                                        {type}
                                    </div>
                                ))}
                            </div>
                            <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Address / Location</FormLabel>
                            <FormControl>
                                <AddressAutocomplete 
                                    value={field.value} 
                                    onChange={field.onChange} 
                                />
                            </FormControl>
                            <FormDescription className="text-xs flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                Powered by Google Maps. Enter manually if not found.
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            {/* Section 2: Equipment */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Stethoscope className="w-5 h-5 text-green-600" />
                        Available Equipment & Services
                    </CardTitle>
                    <CardDescription>Select items that are currently functioning and available.</CardDescription>
                </CardHeader>
                <CardContent>
                    <FormField
                        control={form.control}
                        name="equipment"
                        render={() => (
                            <FormItem>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {EQUIPMENT_OPTIONS.map((item) => (
                                        <FormField
                                            key={item.id}
                                            control={form.control}
                                            name="equipment"
                                            render={({ field }) => {
                                                return (
                                                    <FormItem
                                                        key={item.id}
                                                        className="flex flex-row items-start space-x-3 space-y-0"
                                                    >
                                                        <FormControl>
                                                            <Checkbox
                                                                checked={field.value?.includes(item.id)}
                                                                onCheckedChange={(checked) => {
                                                                    return checked
                                                                        ? field.onChange([...field.value, item.id])
                                                                        : field.onChange(
                                                                            field.value?.filter(
                                                                                (value) => value !== item.id
                                                                            )
                                                                        )
                                                                }}
                                                            />
                                                        </FormControl>
                                                        <FormLabel className="font-normal cursor-pointer">
                                                            {item.label}
                                                        </FormLabel>
                                                    </FormItem>
                                                )
                                            }}
                                        />
                                    ))}
                                </div>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            {/* Section 3: Evidence / Images (New) */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Upload className="w-5 h-5 text-orange-600" />
                        Evidence (Optional)
                    </CardTitle>
                    <CardDescription>Upload photos of the hospital entrance or equipment to help verify this data.</CardDescription>
                </CardHeader>
                <CardContent>
                    <FormField
                        control={form.control}
                        name="images"
                        render={({ field: { onChange, value, ...field } }) => (
                            <FormItem>
                                <FormLabel>Upload Images</FormLabel>
                                <FormControl>
                                    <div className="flex flex-col gap-4">
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            className="cursor-pointer"
                                            onChange={(e) => handleImageChange(e, onChange)}
                                            {...field}
                                        />
                                        
                                        {/* Image Previews */}
                                        {previewImages.length > 0 && (
                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-2">
                                                {previewImages.map((src, index) => (
                                                    <div key={index} className="relative aspect-square rounded-md overflow-hidden border border-gray-200">
                                                        <Image 
                                                            src={src} 
                                                            alt={`Preview ${index}`} 
                                                            fill 
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            {/* Section 4: Verification Info */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Shield className="w-5 h-5 text-purple-600" />
                        Verification Details
                    </CardTitle>
                    <CardDescription>Optional but helps us trust your data.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <FormField
                        control={form.control}
                        name="contributorName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Your Name / Handle (Optional)</FormLabel>
                            <FormControl>
                                <Input placeholder="@username" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="notes"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Additional Notes</FormLabel>
                            <FormControl>
                                <Textarea 
                                    placeholder="Any extra context (e.g., 'MRI is only available on Tuesdays')..." 
                                    className="resize-none" 
                                    {...field} 
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700">
                    <Send className="w-4 h-4 mr-2" /> Submit Contribution
                </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}
