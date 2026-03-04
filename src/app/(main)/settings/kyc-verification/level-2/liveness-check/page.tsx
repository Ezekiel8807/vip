'use client';

import StatusModal from '@/components/StatusModal';
import { Button } from '@/components/ui/button';
import { PATHS } from '@/constants/paths';
import { useKycLevelThreeMutation } from '@/features/settings/hooks/useSettings';
import { useKycThree } from '@/features/settings/providers/KycLevelThreeProvider';
import { useToast } from '@/hooks/use-toast';
import useFileUpload from '@/hooks/useFileUpload';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import Image from 'next/image';
import { redirect, useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { RiCameraFill, RiCameraLine } from 'react-icons/ri';

const SELFIE_INSTRUCTIONS = [
  { id: 1, text: 'Take a clear selfie' },
  { id: 2, text: 'Face the camera directly' },
  { id: 3, text: 'Ensure good lighting' },
  { id: 4, text: 'Remove glasses and face coverings' },
  { id: 5, text: 'Match the pose on your ID' },
];

export default function LivenessCheck() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const { uploadFile, isUploading, progress } = useFileUpload();
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState('');

  const { kycData } = useKycThree();
  const { toast } = useToast();
  const { alertApiError } = useHandleApiError();
  const { mutate: kycLevelThreeMutation, isPending: isKycLevelThreeMutationPending } =
    useKycLevelThreeMutation();

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (capturedImage) {
        URL.revokeObjectURL(capturedImage);
      }
    };
  }, [capturedImage]);

  if (!kycData?.idNumber || !kycData.idImage) redirect(PATHS.kycVerification.documentUpload);

  // const capture = () => {
  //   if (webcamRef.current) {
  //     const imageSrc = webcamRef.current.getScreenshot();
  //     if (!imageSrc) return;
  //     const file = base64ToFile(imageSrc);
  //     setCapturedImage(imageSrc);
  //     uploadFile(file)
  //       .then((res) => {
  //         setCapturedImage(res);
  //       })
  //       .catch(() => setCapturedImage(null));
  //   }
  // };

  const width = 320;
  const height = 320;
  const quality = 0.85;
  const startCamera = useCallback(async () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    try {
      setCapturedImage(null);
      setUploadedImageUrl(null);
      setIsStreaming(false);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: width },
          height: { ideal: height },
        },
        audio: false,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        await videoRef.current.play();
        setIsStreaming(true);
      }
    } catch (err) {
      toast({
        description: 'Camera access denied. Please allow camera permissions.',
        duration: 2000,
      });
    }
  }, [toast]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setIsStreaming(false);
    }
  }, []);

  const capture = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(video, 0, 0, width, height);

    canvas.toBlob(
      (blob) => {
        if (blob) {
          const previewUrl = URL.createObjectURL(blob);
          setCapturedImage(previewUrl);

          stopCamera();

          const file = new File([blob], `selfie-${Date.now()}.jpg`, {
            type: 'image/jpeg',
          });

          uploadFile(file)
            .then((res) => {
              setUploadedImageUrl(res);
            })
            .catch((error) => {
              toast({
                title: error,
                description: 'Failed to upload image. Please try again.',
                duration: 2000,
              });

              if (previewUrl) {
                URL.revokeObjectURL(previewUrl);
              }

              setCapturedImage(null);
              setUploadedImageUrl(null);
            });
        }
      },
      'image/jpeg',
      quality
    );
  }, [stopCamera, uploadFile, toast]);

  const handleRetake = useCallback(() => {
    if (capturedImage) {
      URL.revokeObjectURL(capturedImage);
    }
    setCapturedImage(null);
    setUploadedImageUrl(null);
    startCamera();
  }, [capturedImage, startCamera]);

  const handleSubmit = () => {
    if (!kycData || !uploadedImageUrl) return;
    kycLevelThreeMutation(
      { ...kycData, userImage: uploadedImageUrl },
      {
        onSuccess(data) {
          setSuccessMessage(data.message);
          if (capturedImage) {
            URL.revokeObjectURL(capturedImage);
          }
          setUploadedImageUrl(null);
          setShowSuccessModal(true);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  };

  return (
    <div className="">
      <div className="flex flex-col items-center">
        {!capturedImage ? (
          <div className="item-center justify- relative mb-4 flex flex-col">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-64 w-64 rounded-full border object-cover"
            />
            {!isStreaming && (
              <RiCameraLine className="absolute left-1/3 top-1/3 size-20 text-black/20" />
            )}
            {/* <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={{ facingMode: 'user' }}
            /> */}
          </div>
        ) : (
          <div className="mb-6 flex flex-col items-center">
            <Image
              src={capturedImage}
              height={2000}
              width={2000}
              className="h-64 w-64 rounded-full border object-cover"
              alt="liveness-check"
              unoptimized
            />
          </div>
        )}

        {/* {isStreaming && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
              className="rounded-full border-2 border-dashed border-white/30"
              style={{ width: width * 0.7, height: height * 0.85 }}
            />
          </div>
        )} */}

        <canvas ref={canvasRef} className="hidden" />
      </div>
      <div className="flex flex-col gap-2 pb-4">
        <h2 className="py-4 text-center text-lg font-semibold">Selfie Verification</h2>
        <ul className="mx-auto flex w-fit list-disc flex-col text-sm text-black/60 dark:text-white/60">
          {SELFIE_INSTRUCTIONS.map(({ id, text }) => (
            <li key={id}>{text}</li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-6">
        {!isStreaming && !capturedImage && (
          <Button type="button" onClick={startCamera} className="w-full">
            <RiCameraFill className="size-5" /> Start Camera
          </Button>
        )}

        {isStreaming && (
          <Button type="button" onClick={capture} disabled={isUploading} className="w-full">
            {isUploading ? `Uploading... ${progress}%` : 'Take Photo'}
          </Button>
        )}

        {capturedImage && (
          <Button
            type="button"
            variant="destructive"
            onClick={handleRetake}
            disabled={isUploading}
            className="w-full"
          >
            {isUploading ? `Uploading... ${progress}%` : 'Retake'}
          </Button>
        )}

        <Button
          isLoading={isKycLevelThreeMutationPending}
          type="button"
          variant="secondary"
          disabled={!uploadedImageUrl || isUploading || isKycLevelThreeMutationPending}
          onClick={() => {
            handleSubmit();
          }}
          className="w-full text-primary-blue dark:text-white"
        >
          {capturedImage ? 'Submit' : 'Continue'}
        </Button>
      </div>

      <StatusModal
        type="success"
        open={showSuccessModal}
        title="Success"
        onClose={() => {
          setShowSuccessModal(false);
          router.replace(PATHS.dashboard);
        }}
        description={successMessage}
        // description={`We are reviewing your documents and will\nnotify you the status of KYC 3 soon.`}
        actionText="Continue to dashboard"
        onActionClick={() => {
          setCapturedImage(null);
          setShowSuccessModal(false);
          setSuccessMessage('');
          router.replace(PATHS.dashboard);
        }}
      />
    </div>
  );
}

// export default function ResidentialAddressForm() {
//   const router = useRouter();

//   const { kycData, setKycData } = useKycThree();
//   const { mutate: kycLevelThreeMutation, isPending: isKycLevelThreeMutationPending } =
//     useKycLevelThreeMutation();
//   const { alertApiError } = useHandleApiError();

//   const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

//   const form = useForm<KycResidentialAddressValues>({
//     resolver: zodResolver(validation.kycResidentialAddress),
//     defaultValues: {
//       streetAddress: '',
//       city: '',
//       state: '',
//       lga: '',
//       country: '',
//       postalCode: '',
//       proofOfAddressType: '',
//       proofOfAddressDocument: '',
//     },
//     mode: 'onChange',
//   });

//   const selectedState = useWatch({ control: form.control, name: 'state' });
//   const selectedStateData = NIG_STATES_AND_LGA.find((s) => s.name === selectedState);
//   const lgas = selectedStateData?.lgas ?? [];

//   if (!kycData?.idNumber || !kycData.idImage) redirect(PATHS.kycVerification.documentUpload);
//   if (!kycData?.userImage) redirect(PATHS.kycVerification.livenessCheck);

//   function onSubmit(data: KycResidentialAddressValues) {
//     if (!kycData) {
//       return;
//     }
//     kycLevelThreeMutation(
//       { ...kycData, ...data },
//       {
//         onSuccess() {
//           setShowSuccessModal(true);
//           setKycData(null);
//           form.reset();
//         },
//         onError(error) {
//           alertApiError(error);
//         },
//       }
//     );
//   }

//   return (
//     <div className="">
//       <div className="mb-8">
//         <h2 className="text-2xl font-semibold">Residential Address</h2>
//         <p className="mt-1 text-sm text-gray-500">Provide your current residential address</p>
//       </div>

//       <Form {...form}>
//         <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
//           <FormField
//             control={form.control}
//             name="streetAddress"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   Street Address<span className="text-red-500">*</span>
//                 </FormLabel>
//                 <FormControl>
//                   <Input placeholder="Enter your address" {...field} />
//                 </FormControl>
//               </FormItem>
//             )}
//           />

//           <FormField
//             control={form.control}
//             name="city"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   City / Town <span className="text-red-500">*</span>
//                 </FormLabel>
//                 <FormControl>
//                   <Input placeholder="Enter your address" {...field} />
//                 </FormControl>
//               </FormItem>
//             )}
//           />

//           <div className="grid grid-cols-2 gap-4">
//             <FormField
//               control={form.control}
//               name="state"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>
//                     State/Region<span className="text-red-500">*</span>
//                   </FormLabel>
//                   <Select
//                     value={field.value}
//                     onValueChange={(value) => {
//                       field.onChange(value);
//                       form.setValue('lga', '');
//                     }}
//                   >
//                     <FormControl>
//                       <SelectTrigger>
//                         <SelectValue placeholder="Select State" />
//                       </SelectTrigger>
//                     </FormControl>
//                     <SelectContent>
//                       {NIG_STATES_AND_LGA.map((state) => (
//                         <SelectItem key={state.code} value={state.name}>
//                           {state.name}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </FormItem>
//               )}
//             />
//             <FormField
//               control={form.control}
//               name="lga"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>
//                     Local Government Area<span className="text-red-500">*</span>
//                   </FormLabel>
//                   <Select
//                     value={field.value}
//                     onValueChange={field.onChange}
//                     disabled={!selectedState}
//                   >
//                     <FormControl>
//                       <SelectTrigger>
//                         <SelectValue placeholder="Select LGA" />
//                       </SelectTrigger>
//                     </FormControl>
//                     <SelectContent>
//                       {lgas.map((lga) => (
//                         <SelectItem key={lga} value={lga}>
//                           {lga}
//                         </SelectItem>
//                       ))}
//                     </SelectContent>
//                   </Select>
//                 </FormItem>
//               )}
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <FormField
//               control={form.control}
//               name="country"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>
//                     Country<span className="text-red-500">*</span>
//                   </FormLabel>
//                   <Select onValueChange={field.onChange}>
//                     <FormControl>
//                       <SelectTrigger>
//                         <SelectValue placeholder="Select Country" />
//                       </SelectTrigger>
//                     </FormControl>
//                     <SelectContent>
//                       <SelectItem value="nigeria">Nigeria</SelectItem>
//                     </SelectContent>
//                   </Select>
//                 </FormItem>
//               )}
//             />
//             <FormField
//               control={form.control}
//               name="postalCode"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>
//                     Postal Code<span className="text-red-500">*</span>
//                   </FormLabel>
//                   <FormControl>
//                     <Input placeholder="postal code" {...field} />
//                   </FormControl>
//                 </FormItem>
//               )}
//             />
//           </div>

//           <FormField
//             control={form.control}
//             name="proofOfAddressType"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>
//                   Document Type<span className="text-red-500">*</span>
//                 </FormLabel>
//                 <Select onValueChange={field.onChange}>
//                   <FormControl>
//                     <SelectTrigger>
//                       <SelectValue placeholder="E.g. Utility Bill, Bank Statement" />
//                     </SelectTrigger>
//                   </FormControl>
//                   <SelectContent>
//                     <SelectItem value="utility_bill">Utility Bill</SelectItem>
//                     <SelectItem value="bank_statement">Bank Statement</SelectItem>
//                   </SelectContent>
//                 </Select>
//               </FormItem>
//             )}
//           />

//           <FormField
//             control={form.control}
//             name="proofOfAddressDocument"
//             render={({ field }) => (
//               <FormItem>
//                 <div className="flex items-center gap-1">
//                   <FormLabel>Upload ID Document </FormLabel>
//                   <span className="text-red-600">*</span>
//                 </div>
//                 <FormControl {...field}>
//                   <DragAndDropUpload ref={field.ref} onChange={field.onChange} />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />

//           <Button
//             type="submit"
//             disabled={!form.formState.isValid || isKycLevelThreeMutationPending}
//             className="mt-4 w-full"
//           >
//             Confirm
//           </Button>
//         </form>
//       </Form>

//       <StatusModal
//         type="success"
//         open={showSuccessModal}
//         title="Success"
//         onClose={() => {
//           setShowSuccessModal(false);
//           router.push(PATHS.dashboard);
//         }}
//         description={`We are reviewing your documents and will\nnotify you the status of KYC 2 soon.`}
//         actionText="Continue to dashboard"
//         onActionClick={() => {
//           setShowSuccessModal(false);
//           router.push(PATHS.dashboard);
//         }}
//       />
//     </div>
//   );
// }
