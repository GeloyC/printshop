import { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";


// types
import type { 
    BasicInformationType, 
    Configuration, 
    SelectedServiceType,
    fileRequirement
} from "../../../types/service/service.type";

// components
import SSBasicInformation from "./SSBasicInformation";
import SSThumbnail from "./SSThumbnail";
import SSConfiguration from "./SSConfiguration";
import ReturnButton from "../../../components/ui/ReturnButton";
import ModalWrapper from "../../../components/wrapper/ModalWrapper";
import ConfigurationEditModal from "../../../components/modal/admin/ConfigurationEditModal";
import SSFileRequirement from "./SSFileRequirement";
import DeleteServiceAlert from "../../../components/modal/admin/DeleteServiceAlert";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import ConfigurationFields from "../../../components/modal/admin/ConfigurationFields";


// utils
import { deleteService, updateService } from "../../../api/service.api";
import AdminToast from "../../../components/ui/ToastAdmin";
import TopLoadingBar from "../../../components/ui/TopLoadingBar";

type SelectedServiceFormProp = {
    service: SelectedServiceType
}

function SelectedServiceForm ({ service }: SelectedServiceFormProp) {

    console.log(service);

    const location = useLocation();

    const message = location.state?.message;
    const dismissToast = () => {
        setTimeout(() => {
            navigate(location.pathname, {
                replace: true,
                state: null
            })
        }, 1500)
    };

    if (location.state?.message) {
        dismissToast();
    }

    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const [newThumbnail, setNewThumbnail] = useState<File|null>(null);
    const [thumbnailPreview, setThumbnailPreview] = useState<string>(service.thumbnail_url);

    const [basicInformation, setBasicInformation] = useState<BasicInformationType>({
        name: service.name,
        description: service.description,
    })

    const parsedFileRequirements = JSON.parse(String(service.file_requirements));
    const [acceptedFiles, setAcceptedFiles] = useState<fileRequirement[]>(parsedFileRequirements);

    const [isActive, setIsActive] = useState<boolean>(service.is_active);
    console.log(isActive, service.is_active);

    // todo: populate the configs with actual data from db
    const [configs, setConfigs] = useState<Configuration[]>(() => JSON.parse(service.configuration));

    const [newConfig, setNewConfig] = useState<Configuration>({
        id: crypto.randomUUID(),
        label: '',
        type: '',
        options: []
    });

    const [selectedConfigEdit, setSelectedConfigEdit] = useState<Configuration>({
        id: crypto.randomUUID(),
        label: '',
        type: '',
        options: []
    });

    const [isConfigEditModalOpen, setIsConfigEditModalOpen] = useState<boolean>(false);
    const [isAddConfigModalOpen, setIsAddConfigModalOpen] = useState<boolean>(false);

    const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
    const navigate = useNavigate();


    const closeConfigModal = () => {
        setIsAddConfigModalOpen(false);
        setNewConfig({
            id: "",
            label: '',
            type: '',
            options: []
        })
    };

    const base_price = configs.reduce((total, config) => {
        const lowestPrice = config.options.reduce((lowest, option) => {
            return Math.min(lowest, Number(option.price));
        }, Infinity);

        return total + lowestPrice;
    }, 0);

    const queryClient = useQueryClient();
    const handleDeleteService = useMutation({
        mutationFn: async (id: string) => {
            return await deleteService(id)
        }, onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['services'] });
            setDeleteModalOpen(false);

            
            navigate('/admin/service', {
                state: {
                    message: `${service.name} deleted successfully`
                }
            });
        }, onError: (err: unknown) => {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 409) {
                    console.log('error message:', err.response.data.message);
                    return;
                }
                
                
                console.log(err.response?.data);
            } else {
                console.log('Unexpected error:', err);
            }
            throw err;
        }
    });

    
    const serviceNameUpdated = service.name !== basicInformation.name;
    const serviceDescriptionUpdated = service.description !== basicInformation.description;

    const fileRequirementUpdated =
        parsedFileRequirements.length !== acceptedFiles.length ||
        !parsedFileRequirements.every((item: { extension: string }) =>
            acceptedFiles.some(
                accepted => accepted.extension === item.extension
            )
        );

    const serviceThumbnailUpdated = thumbnailPreview !== service.thumbnail_url;

    const isEqual = (a: unknown, b: unknown) => {
        return JSON.stringify(a) === JSON.stringify(b);
    };
    const serviceConfigUpdated = !isEqual(JSON.parse(service.configuration), configs);
    const statusChanged = isActive !== service.is_active;

    const hasChanges = 
        serviceNameUpdated ||
        serviceDescriptionUpdated ||
        fileRequirementUpdated || 
        serviceThumbnailUpdated ||
        statusChanged ||
        serviceConfigUpdated;


    const handleUpdateService = useMutation({
        mutationFn: async () => {
            const formData = new FormData();


            if (serviceNameUpdated && basicInformation.name !== null) {
                formData.append('name', basicInformation.name.trim());
            }

            if (serviceDescriptionUpdated && basicInformation.description !== null) {
                formData.append('description', basicInformation.description);
            }

            if (base_price) {
                formData.append('base_price', String(base_price));
            }

            if (fileRequirementUpdated && acceptedFiles.length !== 0) {
                formData.append('file_requirements', JSON.stringify(acceptedFiles))
            }

            if (serviceThumbnailUpdated) {
                if (newThumbnail) {
                    formData.append('thumbnail_file', newThumbnail);
                }
            }

            if (statusChanged) {
                formData.append('is_active', String(isActive ? 1 : 0))
            }

            if (serviceConfigUpdated && configs.length !== 0) {
                formData.append('configuration', JSON.stringify(configs));
            }
            
            return await updateService(formData, service.id);
        }, 
        onSuccess: async () => {
            const slug = basicInformation.name.split(' ').join('_').toLowerCase();
            
            await queryClient.invalidateQueries({ queryKey: ['services'] });

            setIsEditing(false);

            navigate(`/admin/service/${slug}`, {
                state: {
                    message: 'Service updated successfully!'
                }
            });

        }, onError: (err: unknown) => {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 409) {
                    console.log('error message:', err.response.data.message);
                    return;
                }
                const errors = err.response?.data?.errors;
                if (errors) {
                    const allErrors = Object.values(errors).flat();
                    const combinedErrors = allErrors.join(' ');

                    setError(combinedErrors)
                }
                
                console.log(err.response?.data);
            } else {
                console.log('Unexpected error:', err);
            }
            throw err;
        }
    });


    const handleCancelEdit = () => {
        // add the original state for thumbnail later
        setThumbnailPreview(service.thumbnail_url);
        setBasicInformation({
            name: service.name,
            description: service.description,
        });

        setAcceptedFiles(parsedFileRequirements);
        setConfigs((() => JSON.parse(service.configuration)));
    }

    
    const checkIfLoading =
        handleUpdateService.isPending ||
        handleDeleteService.isPending;
    

    return (
        <>
            <TopLoadingBar isLoading={checkIfLoading} />
            <main className="relative flex flex-col w-full h-full bg-[#fafafa]">
                <div className="sticky top-0 flex items-center justify-between w-full h-[3.5rem] bg-[#fafafa] p-[1rem] border-b border-[#292929]/10">
                    <div className="flex items-center w-full gap-[2rem]">
                        <div className="flex items-center gap-[0.5rem]">
                            <ReturnButton path="/admin/service" />
                            <span className="text-[20px] font-bold leading-none text-[#292929]">{service?.name}</span>
                        </div>

                        {isEditing && (
                            <div className="flex items-center gap-[0.3rem] bg-[#ff0000]/15 p-[0.5rem] rounded-[10px]">
                                <div className="size-2 rounded-full bg-[#ff0000]" />
                                <span className="text-sm text-[#b90000] font-bold leading-none">Currently editing</span>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-[0.3rem]">

                        {!isEditing ? (
                            <>
                                <button onClick={()=>setDeleteModalOpen(true)} className="flex items-center gap-[0.3rem] p-[0.75rem] px-[1rem] cursor-pointer opacity-100 hover:bg-[#b90000]/10 active:bg-transparent active:opacity-100 rounded-[10px] transition-all duration-200">
                                    <span className="text-[14px] text-[#ff0000] font-bold leading-none">Delete</span>
                                </button>

                                <button onClick={()=>setIsEditing(true)} className="flex items-center gap-[0.3rem] bg-[#292929] hover:bg-[#292929]/80 active:bg-[#141414] p-[0.75rem] px-[1rem] rounded-[10px] cursor-pointer transition-all duration-200">
                                    <span className="text-[14px] text-[#fff] font-bold leading-none text-nowrap">Edit details</span>
                                </button>
                            </>
                        ):(
                            <>
                                <button onClick={()=>{
                                    setIsEditing(false)
                                    handleCancelEdit()
                                }} className="flex bg-[#f2f2f2] hover:bg-[#B1B2B5]/50 active:bg-[#f2f2f2] p-[0.75rem] px-[1rem] cursor-pointer rounded-[10px] transition-all duration-200">
                                    <span className="text-[14px] text-[#292929] font-bold leading-none text-nowrap">Cancel</span>
                                </button>

                                <button onClick={()=>handleUpdateService.mutate()} 
                                disabled={!hasChanges}
                                className={`flex items-center gap-[0.3rem] bg-[#008000] p-[0.75rem] px-[1rem] rounded-[10px] transition-all duration-200 ${!hasChanges ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#0F4D0F] active:bg-[#008000] cursor-pointer'}`}>
                                    <span className="text-[14px] text-[#fff] font-bold leading-none text-nowrap">Save Changes</span>
                                </button>
                            </>
                        )}

                    </div>
                </div>


                <div className="grid grid-cols-[6fr_4fr] items-start w-full h-[calc(100dvh-3.5rem)] gap-[2rem] p-[2rem] px-[3rem]  overflow-y-auto thin-scrollbar">
                    <section className="flex flex-col w-[full] gap-[3rem]">
                        <SSBasicInformation 
                            basicInformation={basicInformation}
                            basePrice={base_price}
                            setBasicInformation={setBasicInformation}
                            isEditing={isEditing}
                        />

                        <SSFileRequirement 
                            acceptedFiles={acceptedFiles}
                            setAcceptedFiles={setAcceptedFiles}
                            isEditing={isEditing}
                        />

                        <SSConfiguration 
                            configs={configs}
                            setConfigs={setConfigs}
                            setSelectedConfigEdit={setSelectedConfigEdit}
                            openEditConfigModal={()=>setIsConfigEditModalOpen(true)}
                            openAddConfigModal={()=>setIsAddConfigModalOpen(true)}
                            isEditing={isEditing}
                        />
                    </section>

                    <section className="flex flex-col w-[full] gap-[3rem]">
                        <SSThumbnail 
                            currentImage={thumbnailPreview}
                            setNewThumbnail={setNewThumbnail}
                            setThumbnailPreview={setThumbnailPreview}
                            isEditing={isEditing}
                        />

                        <div className="flex flex-col w-full gap-[1rem]">
                            <div className="flex items-center gap-[0.5rem]">
                                <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                                    <span className="text-xs font-bold text-[#fafafa]">4</span>
                                </div>
                                <span className="text-md font-bold text-[#292929]">Status</span>
                            </div>

                            <div className="grid grid-cols-2 w-full bg-[#e6e6e6] rounded-[15px] p-[0.3rem] gap-[0.3rem]">
                                <button 
                                    onClick={()=>setIsActive(true)} 
                                    disabled={!isEditing}
                                    className={`
                                        ${isActive 
                                            ? 'bg-[#498d49] text-[#fafafa]' 
                                            : ''
                                        } 
                                        ${isEditing
                                            ? 'opacity-100 hover:bg-[#498d49]/50' 
                                            : 'opacity-50'
                                        }
                                        py-[0.5rem] rounded-[10px] cursor-pointer
                                    `}
                                >
                                    <span className="text-sm font-bold leading-none">Active</span>
                                </button>

                                <button 
                                    onClick={()=>setIsActive(false)} 
                                    disabled={!isEditing}
                                    className={`
                                        ${!isActive
                                            ? 'bg-[#b90000] text-[#fafafa]'
                                            : ''
                                        } 
                                        ${isEditing
                                            ? 'opacity-100 hover:bg-[#b90000]/50' 
                                            : 'opacity-50'
                                        }
                                        py-[0.3rem] rounded-[10px] cursor-pointer
                                    `}
                                >
                                    <span className="text-sm font-bold leading-none">Inactive</span>
                                </button>
                            </div>
                        </div>

                    </section>
                </div>
            </main>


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

            {isAddConfigModalOpen && (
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

            {deleteModalOpen && (
                <ModalWrapper>
                    <DeleteServiceAlert 
                        close={()=>setDeleteModalOpen(false)}
                        deleteService={()=>handleDeleteService.mutate(service.id)}
                        deletePending={handleDeleteService.isPending}
                        name={service.name}
                    />
                </ModalWrapper>
            )}

            {message && (
                <AdminToast 
                    message={message}
                    color='#CCFFCC'
                />
            )}

            {error && (
                <AdminToast 
                    message={error}
                    color='#FF5F15'
                />
            )}
        </>
    )
}

export default SelectedServiceForm;