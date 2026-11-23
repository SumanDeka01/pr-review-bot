import RepositoryModel from "../models/reposority.model";


export const createRepository = async (input: {
  githubRepoId: number;
  owner: string;
  name: string;
  fullName: string;
  description?: string;
  defaultBranch?: string;
  installationId?: number;
}) => {

  const existingRepository = await Repository.findOne({
    githubRepoId: input.githubRepoId,
  });

  if (existingRepository) {
    throw new Error("Repository already exists");
  }


  const repository = await Repository.create(input);

  return repository;
};


export const getAllRepositories = async () => {
  const repositories = await Repository.find({
    isActive: true,
  }).sort({ createdAt: -1 });

  return repositories;
};


export const getRepositoryById = async (id: string) => {
  const repository = await Repository.findById(id);

  if (!repository) {
    throw new Error("Repository not found");
  }

  return repository;
};


export const updateRepository = async (
  id: string,
  updateData: {
    description?: string;
    defaultBranch?: string;
    isActive?: boolean;
  }
) => {
  const repository = await Repository.findByIdAndUpdate(
    id,
    updateData,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!repository) {
    throw new Error("Repository not found");
  }

  return repository;
};


export const deactivateRepository = async (id: string) => {
  const repository = await Repository.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );

  if (!repository) {
    throw new Error("Repository not found");
  }

  return repository;
};