import type {PermissionActionDto} from "@/dto/permission/PermissionActionDto.ts";

export interface PermissionUpdateDto {

    resource: string;
    action: typeof PermissionActionDto;
}