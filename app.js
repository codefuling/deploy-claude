const express = require('express');
const cors = require('cors');
const prisma = require('./prisma/client');

const app = express();

// 미들웨어 설정
app.use(express.json());

// CORS 설정
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 요청 로깅 미들웨어
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ====== POST (게시글) API ======

// GET /api/posts - 모든 게시글 목록 조회 (최신순)
app.get('/api/posts', async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: {
        createdAt: 'desc'
      },
      select: {
        id: true,
        title: true,
        content: true,
        authorName: true,
        viewCount: true,
        createdAt: true,
        updatedAt: true
      }
    });

    res.status(200).json({
      success: true,
      data: posts,
      count: posts.length
    });
  } catch (error) {
    console.error('GET /api/posts 에러:', error);
    res.status(500).json({
      success: false,
      message: '게시글 목록 조회 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// GET /api/posts/:id - 특정 게시글 상세 조회 + 조회수 증가
app.get('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // ID 검증
    const postId = Number(id);
    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID는 양의 정수여야 합니다.'
      });
    }

    // 게시글 존재 여부 확인 및 조회수 증가
    const post = await prisma.post.update({
      where: { id: postId },
      data: {
        viewCount: {
          increment: 1
        }
      },
      include: {
        comments: {
          orderBy: {
            createdAt: 'desc'
          }
        }
      }
    });

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: '해당 게시글을 찾을 수 없습니다.'
      });
    }
    console.error('GET /api/posts/:id 에러:', error);
    res.status(500).json({
      success: false,
      message: '게시글 조회 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// POST /api/posts - 새 게시글 작성
app.post('/api/posts', async (req, res) => {
  try {
    const { title, content, authorName } = req.body;

    // 입력값 검증
    if (!title || typeof title !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'title은 필수 입력값이며 문자열이어야 합니다.'
      });
    }

    if (title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '제목은 비어있을 수 없습니다.'
      });
    }

    if (title.trim().length > 200) {
      return res.status(400).json({
        success: false,
        message: '제목은 200자 이하여야 합니다.'
      });
    }

    if (!content || typeof content !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'content는 필수 입력값이며 문자열이어야 합니다.'
      });
    }

    if (content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '내용은 비어있을 수 없습니다.'
      });
    }

    if (!authorName || typeof authorName !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'authorName은 필수 입력값이며 문자열이어야 합니다.'
      });
    }

    if (authorName.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '작성자명은 비어있을 수 없습니다.'
      });
    }

    if (authorName.trim().length > 50) {
      return res.status(400).json({
        success: false,
        message: '작성자명은 50자 이하여야 합니다.'
      });
    }

    // 게시글 생성
    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        content: content.trim(),
        authorName: authorName.trim()
      }
    });

    res.status(201).json({
      success: true,
      data: post,
      message: '게시글이 작성되었습니다.'
    });
  } catch (error) {
    console.error('POST /api/posts 에러:', error);
    res.status(500).json({
      success: false,
      message: '게시글 작성 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// PUT /api/posts/:id - 게시글 수정
app.put('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    // ID 검증
    const postId = Number(id);
    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID는 양의 정수여야 합니다.'
      });
    }

    // 수정할 데이터 구성
    const updateData = {};

    if (title !== undefined) {
      if (typeof title !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'title은 문자열이어야 합니다.'
        });
      }

      if (title.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: '제목은 비어있을 수 없습니다.'
        });
      }

      if (title.trim().length > 200) {
        return res.status(400).json({
          success: false,
          message: '제목은 200자 이하여야 합니다.'
        });
      }

      updateData.title = title.trim();
    }

    if (content !== undefined) {
      if (typeof content !== 'string') {
        return res.status(400).json({
          success: false,
          message: 'content는 문자열이어야 합니다.'
        });
      }

      if (content.trim().length === 0) {
        return res.status(400).json({
          success: false,
          message: '내용은 비어있을 수 없습니다.'
        });
      }

      updateData.content = content.trim();
    }

    // 수정할 데이터가 없으면 에러
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: '수정할 데이터가 없습니다.'
      });
    }

    // 게시글 수정
    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: updateData
    });

    res.status(200).json({
      success: true,
      data: updatedPost,
      message: '게시글이 수정되었습니다.'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: '해당 게시글을 찾을 수 없습니다.'
      });
    }
    console.error('PUT /api/posts/:id 에러:', error);
    res.status(500).json({
      success: false,
      message: '게시글 수정 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// DELETE /api/posts/:id - 게시글 삭제
app.delete('/api/posts/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // ID 검증
    const postId = Number(id);
    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID는 양의 정수여야 합니다.'
      });
    }

    // 게시글 삭제 (관련 댓글은 CASCADE로 자동 삭제)
    const deletedPost = await prisma.post.delete({
      where: { id: postId }
    });

    res.status(200).json({
      success: true,
      data: deletedPost,
      message: '게시글이 삭제되었습니다.'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: '해당 게시글을 찾을 수 없습니다.'
      });
    }
    console.error('DELETE /api/posts/:id 에러:', error);
    res.status(500).json({
      success: false,
      message: '게시글 삭제 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// ====== COMMENT (댓글) API ======

// GET /api/posts/:postId/comments - 특정 게시글의 댓글 목록 조회
app.get('/api/posts/:postId/comments', async (req, res) => {
  try {
    const { postId } = req.params;

    // PostID 검증
    const postIdNum = Number(postId);
    if (!Number.isInteger(postIdNum) || postIdNum <= 0) {
      return res.status(400).json({
        success: false,
        message: 'postId는 양의 정수여야 합니다.'
      });
    }

    // 게시글 존재 여부 확인
    const post = await prisma.post.findUnique({
      where: { id: postIdNum }
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: '해당 게시글을 찾을 수 없습니다.'
      });
    }

    // 댓글 목록 조회
    const comments = await prisma.comment.findMany({
      where: { postId: postIdNum },
      orderBy: { createdAt: 'desc' }
    });

    res.status(200).json({
      success: true,
      data: comments,
      count: comments.length
    });
  } catch (error) {
    console.error('GET /api/posts/:postId/comments 에러:', error);
    res.status(500).json({
      success: false,
      message: '댓글 목록 조회 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// POST /api/posts/:postId/comments - 댓글 작성
app.post('/api/posts/:postId/comments', async (req, res) => {
  try {
    const { postId } = req.params;
    const { content, authorName } = req.body;

    // PostID 검증
    const postIdNum = Number(postId);
    if (!Number.isInteger(postIdNum) || postIdNum <= 0) {
      return res.status(400).json({
        success: false,
        message: 'postId는 양의 정수여야 합니다.'
      });
    }

    // 게시글 존재 여부 확인
    const post = await prisma.post.findUnique({
      where: { id: postIdNum }
    });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: '해당 게시글을 찾을 수 없습니다.'
      });
    }

    // 입력값 검증
    if (!content || typeof content !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'content는 필수 입력값이며 문자열이어야 합니다.'
      });
    }

    if (content.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '댓글 내용은 비어있을 수 없습니다.'
      });
    }

    if (content.trim().length > 500) {
      return res.status(400).json({
        success: false,
        message: '댓글은 500자 이하여야 합니다.'
      });
    }

    if (!authorName || typeof authorName !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'authorName은 필수 입력값이며 문자열이어야 합니다.'
      });
    }

    if (authorName.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '작성자명은 비어있을 수 없습니다.'
      });
    }

    if (authorName.trim().length > 50) {
      return res.status(400).json({
        success: false,
        message: '작성자명은 50자 이하여야 합니다.'
      });
    }

    // 댓글 생성
    const comment = await prisma.comment.create({
      data: {
        content: content.trim(),
        authorName: authorName.trim(),
        postId: postIdNum
      }
    });

    res.status(201).json({
      success: true,
      data: comment,
      message: '댓글이 작성되었습니다.'
    });
  } catch (error) {
    console.error('POST /api/posts/:postId/comments 에러:', error);
    res.status(500).json({
      success: false,
      message: '댓글 작성 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// DELETE /api/comments/:id - 댓글 삭제
app.delete('/api/comments/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // ID 검증
    const commentId = Number(id);
    if (!Number.isInteger(commentId) || commentId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'ID는 양의 정수여야 합니다.'
      });
    }

    // 댓글 삭제
    const deletedComment = await prisma.comment.delete({
      where: { id: commentId }
    });

    res.status(200).json({
      success: true,
      data: deletedComment,
      message: '댓글이 삭제되었습니다.'
    });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: '해당 댓글을 찾을 수 없습니다.'
      });
    }
    console.error('DELETE /api/comments/:id 에러:', error);
    res.status(500).json({
      success: false,
      message: '댓글 삭제 중 오류가 발생했습니다.',
      error: error.message
    });
  }
});

// 404 핸들러
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: '요청한 엔드포인트를 찾을 수 없습니다.'
  });
});

// 에러 핸들링 미들웨어
app.use((err, req, res, next) => {
  console.error('전체 에러:', err);
  res.status(500).json({
    success: false,
    message: '서버 오류가 발생했습니다.',
    error: err.message
  });
});

module.exports = app;
