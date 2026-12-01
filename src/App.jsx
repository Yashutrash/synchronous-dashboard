import React, { useState, useEffect } from 'react';
import { useTheme } from './context/ThemeContext';
import ShowcaseShell from './components/ShowcaseShell';
import EmberApp from './components/ember/EmberApp';
import FluentaApp from './components/fluenta/FluentaApp';

// Modals
import TrackPostModal from './components/TrackPostModal';
import CreateTaskModal from './components/CreateTaskModal';
import AddMemberModal from './components/AddMemberModal';
import AddReelModal from './components/AddReelModal';
import AddProjectModal from './components/AddProjectModal';
import TaskChatModal from './components/TaskChatModal';

// Initial Data
import {
  initialMembers,
  initialTasks,
  initialPosts,
  initialTimeOff,
  initialReels,
  initialClients,
  initialAttendance
} from './data/initialData';

export default function App() {
  const { themeMode, setThemeMode, fluentaTheme, toggleFluentaDark } = useTheme();

  // Persistent States (All strictly from Video 1)
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('syn_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('syn_posts');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('syn_members');
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [timeOffList, setTimeOffList] = useState(() => {
    const saved = localStorage.getItem('syn_time_off');
    return saved ? JSON.parse(saved) : initialTimeOff;
  });

  const [reels, setReels] = useState(() => {
    const saved = localStorage.getItem('syn_reels');
    return saved ? JSON.parse(saved) : initialReels;
  });

  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('syn_clients');
    return saved ? JSON.parse(saved) : initialClients;
  });

  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('syn_attendance');
    return saved ? JSON.parse(saved) : initialAttendance;
  });

  // Modals state
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [isReelModalOpen, setIsReelModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [activeChatTask, setActiveChatTask] = useState(null);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('syn_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('syn_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('syn_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('syn_time_off', JSON.stringify(timeOffList));
  }, [timeOffList]);

  useEffect(() => {
    localStorage.setItem('syn_reels', JSON.stringify(reels));
  }, [reels]);

  useEffect(() => {
    localStorage.setItem('syn_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('syn_attendance', JSON.stringify(attendance));
  }, [attendance]);

  // Actions
  const handleUpdateTaskColumn = (taskId, newCol) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          column: newCol,
          statusBadge: newCol === 'COMPLETED' ? 'COMPLETE' : newCol === 'WORKING' ? 'IN PROGRESS' : 'PENDING'
        };
      }
      return t;
    }));
  };

  const handleSaveTask = (taskData) => {
    if (editingTask && editingTask.id) {
      setTasks(prev => prev.map(t => t.id === editingTask.id ? { ...t, ...taskData } : t));
      setEditingTask(null);
    } else {
      setTasks(prev => [taskData, ...prev]);
    }
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleOpenTaskModal = (task = null) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleAddPost = (postData) => {
    setPosts(prev => [postData, ...prev]);
  };

  const handleAddMember = (memberData) => {
    setMembers(prev => [...prev, memberData]);
  };

  const handleDeleteMember = (memberId) => {
    setMembers(prev => prev.filter(m => m.id !== memberId));
  };

  const handleUpdateTimeOffStatus = (id, newStatus) => {
    setTimeOffList(prev => prev.map(to => to.id === id ? { ...to, status: newStatus } : to));
  };

  const handleAddLeaveRequest = (leaveReq) => {
    setTimeOffList(prev => [leaveReq, ...prev]);
  };

  const handleAddReel = (reelData) => {
    setReels(prev => [reelData, ...prev]);
  };

  const handleDeleteReel = (reelId) => {
    setReels(prev => prev.filter(r => r.id !== reelId));
  };

  const handleAddProject = (projectData) => {
    setClients(prev => [projectData, ...prev]);
  };

  const handleToggleAttendance = (id, newStatus) => {
    setAttendance(prev => prev.map(a => a.id === id ? { ...a, status: newStatus, checkIn: newStatus === 'PRESENT' ? '10:00 AM' : '-' } : a));
  };

  const handleAddChat = (taskId, chatMsg) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const chats = t.chats || [];
        return { ...t, chats: [...chats, chatMsg] };
      }
      return t;
    }));

    if (activeChatTask && activeChatTask.id === taskId) {
      setActiveChatTask(prev => ({
        ...prev,
        chats: [...(prev.chats || []), chatMsg]
      }));
    }
  };

  return (
    <ShowcaseShell themeMode={themeMode} setThemeMode={setThemeMode}>
      {themeMode === 'ember' ? (
        <EmberApp
          tasks={tasks}
          onUpdateTaskColumn={handleUpdateTaskColumn}
          onOpenTaskModal={handleOpenTaskModal}
          onDeleteTask={handleDeleteTask}
          posts={posts}
          onOpenPostModal={() => setIsPostModalOpen(true)}
          members={members}
          attendance={attendance}
          onToggleAttendance={handleToggleAttendance}
          reels={reels}
          onDeleteReel={handleDeleteReel}
          timeOffList={timeOffList}
          onUpdateTimeOffStatus={handleUpdateTimeOffStatus}
          onAddLeaveRequest={handleAddLeaveRequest}
          clients={clients}
          onOpenClientModal={() => setIsProjectModalOpen(true)}
          onOpenReelModal={() => setIsReelModalOpen(true)}
          onOpenMemberModal={() => setIsMemberModalOpen(true)}
          onDeleteMember={handleDeleteMember}
          onOpenChat={(task) => setActiveChatTask(task)}
        />
      ) : (
        <FluentaApp
          tasks={tasks}
          onUpdateTaskColumn={handleUpdateTaskColumn}
          onOpenTaskModal={handleOpenTaskModal}
          onDeleteTask={handleDeleteTask}
          posts={posts}
          onOpenPostModal={() => setIsPostModalOpen(true)}
          members={members}
          fluentaTheme={fluentaTheme}
          toggleFluentaDark={toggleFluentaDark}
          timeOffList={timeOffList}
          onUpdateTimeOffStatus={handleUpdateTimeOffStatus}
          onAddLeaveRequest={handleAddLeaveRequest}
          clients={clients}
          onOpenClientModal={() => setIsProjectModalOpen(true)}
          reels={reels}
          onDeleteReel={handleDeleteReel}
          onOpenReelModal={() => setIsReelModalOpen(true)}
          attendance={attendance}
          onToggleAttendance={handleToggleAttendance}
          onOpenMemberModal={() => setIsMemberModalOpen(true)}
          onDeleteMember={handleDeleteMember}
          onOpenChat={(task) => setActiveChatTask(task)}
        />
      )}

      {/* Global Action Modals */}
      <CreateTaskModal
        isOpen={isTaskModalOpen}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSaveTask={handleSaveTask}
        members={members}
        editTask={editingTask}
      />

      <TrackPostModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onAddPost={handleAddPost}
      />

      <AddMemberModal
        isOpen={isMemberModalOpen}
        onClose={() => setIsMemberModalOpen(false)}
        onAddMember={handleAddMember}
      />

      <AddReelModal
        isOpen={isReelModalOpen}
        onClose={() => setIsReelModalOpen(false)}
        onAddReel={handleAddReel}
      />

      <AddProjectModal
        isOpen={isProjectModalOpen}
        onClose={() => setIsProjectModalOpen(false)}
        onAddProject={handleAddProject}
      />

      <TaskChatModal
        isOpen={!!activeChatTask}
        onClose={() => setActiveChatTask(null)}
        task={activeChatTask}
        onAddChat={handleAddChat}
      />
    </ShowcaseShell>
  );
}
