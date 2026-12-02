import type {PermissionActionDto} from "@/dto/permission/PermissionActionDto.ts";

export interface PermissionDto {

    id: number;
    resource: string;
    action: typeof PermissionActionDto;
}