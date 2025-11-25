import { createApi } from '@reduxjs/toolkit/query/react'
import { baseQuery } from './features/api'

export const mainApi = createApi({
    reducerPath: 'mainApi',
    baseQuery,
    tagTypes: ["permissions", "competencies", "behaviors", "Scores", "users", "profile", "hospitals"],
    endpoints: (build) => ({
        // === Permissions ===
        getPermissions: build.query({
            query: () => `roles`,
            providesTags: ["permissions"],
        }),
        getPermission: build.query({
            query: (id) => `roles/${id}`,
            providesTags: ["permissions"],
        }),
        deletePermission: build.mutation({
            query: (id) => {
                return {
                    url: `roles/${id}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["permissions", "competencies", "users"]
        }),
        AddPermission: build.mutation({
            query: (data) => {
                return {
                    url: "roles",
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ["permissions", "competencies", "users"]
        }),
        editPermission: build.mutation({
            query: (data) => {
                return {
                    url: `roles/${data.id}`,
                    method: "PUT",
                    body: { name: data.name, editor: data.editor },
                }
            },
            invalidatesTags: ["permissions", "competencies", "users"]
        }),

        // === Hospital ===
        getHospitals: build.query({
            query: () => `hospitals`,
            providesTags: ["hospitals"],
        }),
        getHospital: build.query({
            query: (id) => `hospitals/${id}`,
            providesTags: ["hospitals"],
        }),
        addHospital: build.mutation({
            query: (data) => {
                return {
                    url: "hospitals",
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ["hospitals"]
        }),
        editHospital: build.mutation({
            query: ({ data, id }) => {
                return {
                    url: `hospitals/${id}`,
                    method: "PUT",
                    body: data,
                }
            },
            invalidatesTags: ["hospitals", "users"]
        }),
        deleteHospital: build.mutation({
            query: (id) => {
                return {
                    url: `hospitals/${id}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["hospitals", "users"]
        }),

        // === Competencies ===
        getCompetencies: build.query({
            query: () => `competencies`,
            providesTags: ["competencies"],
        }),
        getCompetency: build.query({
            query: (competencyId) => `competencies/${competencyId}`,
            providesTags: ["competencies"],
        }),
        deleteCompetency: build.mutation({
            query: (id) => {
                return {
                    url: `competencies/${id}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["competencies"]
        }),
        addCompetency: build.mutation({
            query: (data) => {
                return {
                    url: "competencies",
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ["competencies"]
        }),
        editCompetency: build.mutation({
            query: ({ data, id }) => {
                return {
                    url: `competencies/${id}`,
                    method: "PUT",
                    body: data,
                }
            },
            invalidatesTags: ["competencies"]
        }),
        getBehaviors: build.query({
            query: (competencyId) => `competencies/${competencyId}/behaviors`,
            providesTags: ["behaviors"],
        }),
        getBehavior: build.query({
            query: (behaviorId) => `behaviors/${behaviorId}`,
            providesTags: ["behaviors"],
        }),
        addBehavior: build.mutation({
            query: ({ data }) => {
                return {
                    url: `behaviors`,
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ["behaviors"]
        }),
        EditBehavior: build.mutation({
            query: ({ data, id }) => {
                return {
                    url: `behaviors/${id}`,
                    method: "PUT",
                    body: data,
                }
            },
            invalidatesTags: ["behaviors"]
        }),
        deleteBehavior: build.mutation({
            query: (id) => {
                return {
                    url: `behaviors/${id}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["behaviors"]
        }),
        addScore: build.mutation({
            query: (data) => {
                return {
                    url: `scores`,
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ["Scores", "behaviors"]
        }),
        getScoresByBehaviorId: build.query({
            query: (id) => `scores/behavior/${id}`,
            providesTags: ["Scores"],
        }),
        getScoreById: build.query({
            query: (id) => `scores/${id}`,
            providesTags: ["Scores"],
        }),
        EditScore: build.mutation({
            query: ({ data, id }) => {
                return {
                    url: `scores/${id}`,
                    method: "PUT",
                    body: data,
                }
            },
            invalidatesTags: ["Scores", "behaviors"]
        }),
        DeleteScore: build.mutation({
            query: (id) => {
                return {
                    url: `scores/${id}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["Scores", "behaviors"]
        }),

        // === Users ===
        getUsers: build.query({
            query: ({ userRoleId, hospitalId }) => {
                const params = new URLSearchParams();

                if (hospitalId) params.append("hospitalId", hospitalId);
                if (userRoleId) params.append("roleId", userRoleId);

                return `users?${params.toString()}`;
            },
            providesTags: ["users"],
        }),
        getUser: build.query({
            query: ({ userId, year = null }) => `users/${userId}/${year}`,
            providesTags: ["users"],
        }),
        deleteUser: build.mutation({
            query: (id) => {
                return {
                    url: `users/${id}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["users"]
        }),
        AddUser: build.mutation({
            query: (data) => {
                return {
                    url: "users",
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ["users"]
        }),
        editUser: build.mutation({
            query: ({ data, id }) => {
                return {
                    url: `users/${id}`,
                    method: "PUT",
                    body: data,
                }
            },
            invalidatesTags: ["users"]
        }),
        getResult: build.query({
            query: (resultId) => `results/${resultId}`,
            providesTags: ["users"],
        }),
        AddResult: build.mutation({
            query: (data) => {
                return {
                    url: `results`,
                    method: "POST",
                    body: data,
                }
            },
            invalidatesTags: ["users"]
        }),
        EditResult: build.mutation({
            query: ({ resultId, data }) => {
                return {
                    url: `results/${resultId}`,
                    method: "PUT",
                    body: data,
                }
            },
            invalidatesTags: ["users"]
        }),
        DeleteResult: build.mutation({
            query: ({ resultId }) => {
                return {
                    url: `results/${resultId}`,
                    method: "DELETE",
                }
            },
            invalidatesTags: ["users"]
        }),

        // Profile
        getProfile: build.query({
            query: (year) => `users/${year}/profile`,
            providesTags: ["profile"],
        }),
    }),
})

export const {
    useAddPermissionMutation,
    useEditPermissionMutation,
    useGetPermissionsQuery,
    useGetPermissionQuery,
    useDeletePermissionMutation,

    useGetHospitalsQuery,
    useGetHospitalQuery,
    useAddHospitalMutation,
    useEditHospitalMutation,
    useDeleteHospitalMutation,

    useGetCompetenciesQuery,
    useGetCompetencyQuery,
    useDeleteCompetencyMutation,
    useAddCompetencyMutation,
    useEditCompetencyMutation,
    useGetBehaviorsQuery,
    useGetBehaviorQuery,
    useAddBehaviorMutation,
    useEditBehaviorMutation,
    useDeleteBehaviorMutation,
    useAddScoreMutation,
    useGetScoresByBehaviorIdQuery,
    useGetScoreByIdQuery,
    useEditScoreMutation,
    useDeleteScoreMutation,

    useGetUsersQuery,
    useGetUserQuery,
    useDeleteUserMutation,
    useAddUserMutation,
    useEditUserMutation,
    useGetResultQuery,
    useAddResultMutation,
    useEditResultMutation,
    useDeleteResultMutation,
    useGetProfileQuery
} = mainApi