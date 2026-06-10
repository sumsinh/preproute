import api from "../api/axios";

export const getSubjects = () =>
  api.get("/subjects");

export const getTopicsBySubject = subjectId =>
  api.get(`/topics/subject/${subjectId}`);

export const getSubTopicsByTopic = topicId =>
  api.get(`/sub-topics/topic/${topicId}`);