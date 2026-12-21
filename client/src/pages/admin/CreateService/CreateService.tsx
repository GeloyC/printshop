import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

// icon
import Save from '/src/assets/icon/save.svg?react'
import CheckIcon from '/src/assets/icon/check.svg?react'


// component
import ConfigurationFields from "../../../components/modal/admin/ConfigurationFields";
import ModalWrapper from "../../../components/wrapper/ModalWrapper";
import ConfigurationEditModal from "../../../components/modal/admin/ConfigurationEditModal";
import CreateServiceBasicInformation from "./CreateServiceBasicInformation";
import CSConfiguration from "./CSConfiguration";
import ThumbnailComp from "./ThumbnailComp";
import ReturnButton from "../../../components/ui/ReturnButton";

import type { 
    BasicInformationType,
    Configuration 
} from "../../../types/service/service.type";

// service
import { createService } from "../../../api/service.api";
import CSFileRequirement from "./CSFileRequirement";
import AdminToast from "../../../components/ui/ToastAdmin";



// todo
/*
* Creating the service converts the service name to slug ex. Document Print -> document_print
*/

function CreateService () {

    const [isThumbnailUploaded, setIsThumbnailUploaded] = useState<boolean>(false);
    const [thumbnailBlob, setThumbnailBlob] = useState<File|null>(null);
    const [thumbnailPrev, setThumbnailPrev] = useState<string>('')

    // step 1
    const [basicInfo, setBasicInfo] = useState<BasicInformationType>({
        name: '',
        description: ''
    })
    const [isBasicInfoFinished, setIsBasicInfoFinished] = useState<boolean>(false);

    // step 2
    type extensionType = { extension: string }
    const [acceptedFiles, setAcceptedFiles] = useState<extensionType[]>([]);
    const [isAcceptedFilesSelected, setIsAcceptedFilesSelected] = useState<boolean>(false);

    const [isConfigurationFinished, setIsConfigurationFinished] = useState<boolean>(false);
    const [newConfig, setNewConfig] = useState<Configuration>({
        id: crypto.randomUUID(),
        label: '',
        type: '',
        options: []
    });

    const [configs, setConfigs] = useState<Configuration[]>([]);
    const [selectedConfigEdit, setSelectedConfigEdit] = useState<Configuration>({
        id: crypto.randomUUID(),
        label: '',
        type: '',
        options: []
    });


    const [isConfigFieldOpen, setIsConfigFieldOpen] = useState<boolean>(false);
    const [isConfigEditModalOpen, setIsConfigEditModalOpen] = useState<boolean>(false);


    const closeConfigModal = () => {
        setIsConfigFieldOpen(false);
        setNewConfig({
            id: "",
            label: '',
            type: '',
            options: []
        })
    };

    type toastType = {
        message: string,
        color?: string
    }
    const [toast, setToast] = useState<toastType>({
        message: '',
        color: '#fff600'
    });

    

    const queryClient = useQueryClient();
    const handleCreateService = useMutation({
        mutationFn: async () => {
            
            const ServiceFormData = new FormData();
            ServiceFormData.append('name', basicInfo.name);
            ServiceFormData.append('description', basicInfo.description);

            const base_price = configs.reduce((total, config) => {
                const lowestPrice = config.options.reduce((lowest, option) => {
                    return Math.min(lowest, Number(option.price));
                }, Infinity);

                return total + lowestPrice;
            }, 0);

            ServiceFormData.append('base_price', String(base_price));
            ServiceFormData.append('file_requirements', JSON.stringify(acceptedFiles));

            if (thumbnailBlob) {
                ServiceFormData.append('thumbnail_file', thumbnailBlob);
            }

            ServiceFormData.append('configuration', JSON.stringify(configs));
            ServiceFormData.append('slug', basicInfo.name.split(' ').join('_').toLocaleLowerCase());

            console.log('service form data: ', ServiceFormData);
            
            return createService(ServiceFormData);
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['services']});


            setToast({
                message: `${basicInfo.name} successfully created!`,
                color: '#CCFFCC'
            });
            setTimeout(()=>setToast({message: '', color: ''}), 3000);
            

            setThumbnailBlob(null);
            setThumbnailPrev('');
            setAcceptedFiles([]);
            setConfigs([]);
            setNewConfig({
                id: '',
                label: '',
                type: '',
                options: []
            });

        },
        onError: (err: unknown) => {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 409) {
                    console.log('error message:', err.response.data.message);

                    setToast({
                        message: err.response.data.message,
                        color: ' #FF5F15'
                    });
                    setTimeout(()=>setToast({
                        message: '',
                        color: ''
                    }), 3000);

                    return;
                }
                setToast({
                    message: err.response?.data.message,
                    color: ' #FF5F15'
                });
                setTimeout(()=>setToast({
                    message: '',
                    color: ''
                }), 3000);
            } else {
                console.log('Unexpected error:', err);
            }
            throw err;
        }
    });


    return (
        <>
            <div className="relative flex flex-col w-full h-full bg-[#fafafa]">
                
                <div className="sticky top-0 flex items-center justify-between h-[3.5rem] p-[0.5rem] px-[1rem] bg-[#fafafa] border-b border-[#292929]/10">

                    <div className="flex items-center gap-[0.5rem]">
                        <ReturnButton/>
                        <span className="text-lg font-bold text-[#292929]">Create Service</span>
                    </div>
                </div>

                {!handleCreateService.isSuccess && (
                    <div className="grid grid-cols-4 items-center w-full gap-[0.3rem]">
                        {basicInfo.name && basicInfo.description && (
                            <div className="flex flex-col w-full items-start gap-[0.3rem]">
                                <div className={`load-step-progress flex h-[0.3rem] w-full bg-[#498d49] rounded-full`}/>
                                <span className="text-sm text-[#292929] font-bold leading-none pl-[0.5rem]">1. Basic Information</span>
                            </div>
                        )}

                        {acceptedFiles.length > 0 && (
                            <div className="flex flex-col w-full items-start gap-[0.3rem]">
                                <div className={`load-step-progress flex h-[0.3rem] w-full bg-[#498d49] rounded-full`}/>
                                <span className="text-sm text-[#292929] font-bold leading-none pl-[0.5rem]">2. File requirements</span>
                            </div>
                        )}

                        {configs.length > 0 && (
                            <div className="flex flex-col w-full items-start gap-[0.3rem]">
                                <div className={`load-step-progress flex h-[0.3rem] w-full bg-[#498d49] rounded-full`}/>
                                <span className="text-sm text-[#292929] font-bold leading-none pl-[0.5rem]">3. Service Configuration</span>
                            </div>
                        )}

                        {(thumbnailBlob || thumbnailPrev) && (
                            <div className="flex flex-col w-full items-start gap-[0.3rem]">
                                <div className={`load-step-progress flex h-[0.3rem] w-full bg-[#498d49] rounded-full`}/>
                                <span className="text-sm text-[#292929] font-bold leading-none pl-[0.5rem]">4. Thumbnail</span>
                            </div>
                        )}
                    </div>
                )}

                <div className={`flex flex-col w-full h-[calc(100dvh-3.5rem)] items-center justify-center gap-[2rem] p-[2rem] overflow-y-auto thin-scrollbar`}>

                    {!isBasicInfoFinished && (
                        <CreateServiceBasicInformation 
                            basicInfo={basicInfo}
                            setBasicInfo={setBasicInfo}
                            setIsBasicInfoFinished={setIsBasicInfoFinished}
                        />
                    )}

                    {isBasicInfoFinished && !isAcceptedFilesSelected && (
                        <CSFileRequirement 
                            acceptedFiles={acceptedFiles}
                            setAcceptedFiles={setAcceptedFiles}
                            setIsAcceptedFilesSelected={setIsAcceptedFilesSelected}
                            setIsConfigurationFinished={setIsConfigurationFinished}
                            goBack={()=>setIsBasicInfoFinished(false)}
                        />
                    )}

                    {!isConfigurationFinished && isAcceptedFilesSelected && (
                        <CSConfiguration 
                            isConfigFieldOpen={isConfigFieldOpen}
                            setIsConfigFieldOpen={setIsConfigFieldOpen}
                            configs={configs}
                            setConfigs={setConfigs}
                            setSelectedConfigEdit={setSelectedConfigEdit}
                            openEditModal={()=>setIsConfigEditModalOpen(true)}
                            setIsConfigurationFinished={setIsConfigurationFinished}
                            setIsThumbnailUploaded={setIsThumbnailUploaded}
                            goBack={() => {
                                setIsConfigurationFinished(true);
                                setIsAcceptedFilesSelected(false);
                                setIsThumbnailUploaded(true)
                            }}
                        />
                    )}

                    {!isThumbnailUploaded && !handleCreateService.isSuccess && isConfigurationFinished &&(
                        <ThumbnailComp 
                            thumbnailPrev={thumbnailPrev}
                            thumbnailBlob={thumbnailBlob}
                            setThumbnailBlob={setThumbnailBlob}
                            setThumbnailPrev={setThumbnailPrev}
                            setIsThumbnailUploaded={setIsThumbnailUploaded}
                            handleCreateService={()=>handleCreateService.mutate()}
                            isPending={handleCreateService.isPending}
                            goBack={()=>{
                                setIsThumbnailUploaded(true)
                                setIsConfigurationFinished(false)
                            }}
                        /> 
                    )}

                    {handleCreateService.isSuccess && (
                        <div className="flex flex-col items-center justify-center gap-[2rem]">
                            <div className="flex items-center justify-center p-[0.5rem] bg-[#498d49] rounded-full">
                                <CheckIcon className="size-10" color="#ffffff"/>
                            </div>

                            <div className="flex flex-col items-center gap-[0.5rem]">
                                <span className="text-2xl leading-none font-bold text-[#292929]">Success!</span>
                                <span className="text-md leading-none text-[#292929]">{`${basicInfo.name} was created successfully. Users can now view and avail the service.`}</span>
                            </div>

                            <Link to="/admin/service" className="flex items-center p-[0.75rem] rounded-[10px] bg-[#292929] cursor-pointer">
                                <span className="text-sm font-bold text-[#fafafa] leading-none">Go back to Services</span>
                            </Link>
                        </div>
                    )}
                </div>

            </div>

            {isConfigFieldOpen && (
                <ModalWrapper>
                    <ConfigurationFields 
                        setNewConfig={setNewConfig}
                        newConfig={newConfig}
                        setConfigs={setConfigs}
                        configs={configs}
                        closeFields={closeConfigModal}
                    />
                </ModalWrapper>
            )}

            {isConfigEditModalOpen && (
                <ModalWrapper>
                    <ConfigurationEditModal 
                        selectedConfig={selectedConfigEdit}
                        close={()=>setIsConfigEditModalOpen(false)}
                        setSelectedConfigEdit={setSelectedConfigEdit}
                        setConfigs={setConfigs}
                    />
                </ModalWrapper>
            )}

            {toast.message && (
                <AdminToast 
                    message={toast.message}
                    color={toast.color}
                />
            )}
        </>
    )
}

export default CreateService;