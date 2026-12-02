import type {PermissionActionDto} from "@/dto/permission/PermissionActionDto.ts";

export interface PermissionCreateDto {

    resource: string;
    action: typeof PermissionActionDto;
}